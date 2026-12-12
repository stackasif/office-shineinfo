// ==========================================
// KREVO - Firebase Admin SDK (Server Only)
// Verifies Firebase ID tokens sent from the browser.
// Includes a Node crypto fallback for Vercel runtimes where
// firebase-admin's jwks-rsa dependency hits ERR_REQUIRE_ESM.
// ==========================================

import crypto from "crypto";
import { getApps, getApp, initializeApp, cert } from "firebase-admin/app";

function normalizePrivateKey(rawKey) {
  if (!rawKey) return "";

  let key = rawKey.trim();

  if (key.endsWith(",")) {
    key = key.slice(0, -1).trim();
  }

  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }

  key = key.replace(/\\r\\n/g, "\n").replace(/\\n/g, "\n").replace(/\r\n/g, "\n").trim();

  if (!key.includes("BEGIN PRIVATE KEY") && !key.includes("BEGIN RSA PRIVATE KEY")) {
    const cleanBase64 = key.replace(/\s+/g, "");
    const wrapped = cleanBase64.match(/.{1,64}/g)?.join("\n") || cleanBase64;
    key = `-----BEGIN PRIVATE KEY-----\n${wrapped}\n-----END PRIVATE KEY-----\n`;
  }

  return key;
}

function getAdminApp() {
  if (getApps().length > 0) {
    return getApp();
  }

  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const privateKey = normalizePrivateKey(process.env.FIREBASE_PRIVATE_KEY);

  if (!projectId || !clientEmail || !privateKey) {
    return null;
  }

  return initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey,
    }),
  });
}

export function isFirebaseAdminConfigured() {
  return Boolean(
    process.env.FIREBASE_PROJECT_ID &&
      process.env.FIREBASE_CLIENT_EMAIL &&
      process.env.FIREBASE_PRIVATE_KEY
  );
}

// Cached Google public certificates for Firebase ID token verification fallback
let cachedCerts = { certs: null, expiresAt: 0 };

async function getGooglePublicCerts() {
  const now = Date.now();
  if (cachedCerts.certs && now < cachedCerts.expiresAt) {
    return cachedCerts.certs;
  }

  const res = await fetch(
    "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com"
  );
  if (!res.ok) {
    throw new Error("Unable to fetch Firebase public certificates.");
  }

  const certs = await res.json();
  cachedCerts = { certs, expiresAt: now + 60 * 60 * 1000 };
  return certs;
}

async function verifyWithGoogleCerts(idToken, projectId) {
  const parts = String(idToken || "").split(".");
  if (parts.length !== 3) {
    throw new Error("Invalid Firebase ID token format.");
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  const header = JSON.parse(Buffer.from(headerB64, "base64url").toString("utf8"));
  const payload = JSON.parse(Buffer.from(payloadB64, "base64url").toString("utf8"));

  if (header.alg !== "RS256" || !header.kid) {
    throw new Error("Invalid Firebase token header.");
  }

  const certs = await getGooglePublicCerts();
  const pem = certs[header.kid];
  if (!pem) {
    throw new Error("Invalid Firebase token key ID.");
  }

  const verifier = crypto.createVerify("RSA-SHA256");
  verifier.update(`${headerB64}.${payloadB64}`);
  verifier.end();

  const isValid = verifier.verify(pem, Buffer.from(signatureB64, "base64url"));
  if (!isValid) {
    throw new Error("Invalid Firebase token signature.");
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (payload.aud !== projectId) {
    throw new Error("Firebase token audience mismatch.");
  }
  if (payload.iss !== `https://securetoken.google.com/${projectId}`) {
    throw new Error("Firebase token issuer mismatch.");
  }
  if (!payload.sub || payload.exp <= nowSec) {
    throw new Error("Firebase token has expired.");
  }

  return {
    ...payload,
    uid: payload.user_id || payload.sub,
  };
}

export async function verifyFirebaseToken(idToken) {
  const app = getAdminApp();
  if (!app) {
    throw new Error(
      "Firebase Admin SDK is not configured. Add FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY to .env.local."
    );
  }

  try {
    const { getAuth } = await import("firebase-admin/auth");
    return await getAuth(app).verifyIdToken(idToken);
  } catch (error) {
    if (
      error?.code === "ERR_REQUIRE_ESM" ||
      String(error?.message || "").includes("ERR_REQUIRE_ESM")
    ) {
      const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
      return verifyWithGoogleCerts(idToken, projectId);
    }
    throw error;
  }
}
