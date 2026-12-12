import { ok, fail } from "@/lib/api-response";
import { requireAuth, requireRole } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import SupportTicket from "@/models/SupportTicket";
import { ROLES } from "@/constants";

export async function GET(request) {
  try {
    const user = await requireAuth(request);
    await connectDB();

    const filter = user.role === ROLES.ADMIN ? {} : { userId: user._id };
    const tickets = await SupportTicket.find(filter).sort({ createdAt: -1 }).lean();
    return ok(tickets, "Support tickets retrieved.");
  } catch (error) {
    return fail(error.message || "Failed to load tickets.", error.statusCode || 500);
  }
}

export async function POST(request) {
  try {
    const user = await requireAuth(request);
    const body = await request.json();
    await connectDB();

    if (!body.subject || !body.description) {
      return fail("Subject and description are required.", 400);
    }

    const ticket = await SupportTicket.create({
      userId: user._id,
      role: user.role,
      subject: body.subject,
      description: body.description,
    });

    return ok(ticket, "Support ticket created.", 201);
  } catch (error) {
    return fail(error.message || "Failed to submit ticket.", error.statusCode || 500);
  }
}

export async function PATCH(request) {
  try {
    await requireRole(request, [ROLES.ADMIN]);
    const body = await request.json();
    await connectDB();

    const ticket = await SupportTicket.findByIdAndUpdate(
      body.id,
      { $set: { status: body.status } },
      { new: true }
    );
    return ok(ticket, "Support ticket updated.");
  } catch (error) {
    return fail(error.message || "Failed to update ticket.", error.statusCode || 500);
  }
}
