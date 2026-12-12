// ==========================================
// KREVO - Firebase Admin SDK (Server Only)
// Verifies Firebase ID tokens sent from the browser.
// ==========================================

import { getApps, getApp, initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

function normalizePrivateKey(rawKey) {
  if (!rawKey) return "";

  let key = rawKey.trim();

  // Remove trailing comma if copied directly from serviceAccountKey.json
  if (key.endsWith(",")) {
    key = key.slice(0, -1).trim();
  }

  // Remove wrapping single or double quotes if present
  if (
    (key.startsWith('"') && key.endsWith('"')) ||
    (key.startsWith("'") && key.endsWith("'"))
  ) {
    key = key.slice(1, -1);
  }

  // Replace escaped newlines with actual newlines
  key = key.replace(/\\r\\n/g, "\n").replace(/\\n/g, "\n").replace(/\r\n/g, "\n").trim();

  // If user pasted only the base64 body without PEM headers, wrap it cleanly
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

export async function verifyFirebaseToken(idToken) {
  const app = getAdminApp();
  if (!app) {
    throw new Error(
      "Firebase Admin SDK is not configured. Add FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY to .env.local."
    );
  }

  return getAuth(app).verifyIdToken(idToken);
}
