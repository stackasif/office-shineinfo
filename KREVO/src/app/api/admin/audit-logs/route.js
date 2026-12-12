import { ok, fail } from "@/lib/api-response";
import { requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import AuditLog from "@/models/AuditLog";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    await connectDB();
    const logs = await AuditLog.find({}).sort({ createdAt: -1 }).limit(100).lean();
    return ok(logs, "Audit logs retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load audit logs.", error.statusCode || 500);
  }
}
