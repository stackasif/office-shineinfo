// ==========================================
// KREVO - Server Authentication & Role Guard
// Always verifies Firebase ID token and reads the user's
// actual role from MongoDB (never trusts browser role).
// ==========================================

import { connectDB } from "@/lib/mongodb";
import { verifyFirebaseToken } from "@/lib/firebase-admin";
import User from "@/models/User";

export async function getAuthenticatedUser(request) {
  const authHeader = request.headers.get("authorization") || "";
  if (!authHeader.startsWith("Bearer ")) {
    return null;
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return null;
  }

  const decoded = await verifyFirebaseToken(token);
  await connectDB();

  const user = await User.findOne({ firebaseUid: decoded.uid }).lean();
  if (!user) {
    return null;
  }

  return user;
}

export async function requireAuth(request) {
  const user = await getAuthenticatedUser(request);
  if (!user) {
    const error = new Error("Unauthorized. Please sign in.");
    error.statusCode = 401;
    throw error;
  }
  return user;
}

export async function requireRole(request, allowedRoles) {
  const user = await requireAuth(request);
  if (!allowedRoles.includes(user.role)) {
    const error = new Error("Forbidden. You do not have permission.");
    error.statusCode = 403;
    throw error;
  }
  return user;
}
