"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Handshake,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  CreditCard,
} from "lucide-react";

import Sidebar from "@/features/brands/components/dashboard/Sidebar";
import DashboardHeader from "@/features/brands/components/dashboard/DashboardHeader";
import DemoPaymentModal from "@/features/brands/components/collaborations/DemoPaymentModal";
import { useAuth } from "@/features/auth/AuthContext";

const STATUS_STYLES = {
  Active: "bg-[#39734D]/15 text-[#39734D]",
  "In Progress": "bg-[#536D91]/15 text-[#536D91]",
  "Deliverables Submitted": "bg-[#A87524]/15 text-[#A87524]",
  "Revision Requested": "bg-[#B34D45]/15 text-[#B34D45]",
  Completed: "bg-[#39734D]/15 text-[#39734D]",
};

export default function BrandCollaborationsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [collaborations, setCollaborations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState("");
  const [paymentCollab, setPaymentCollab] = useState(null);

  async function loadCollaborations() {
    setLoading(true);
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await fetch("/api/collaborations", { headers });
      if (res.ok) {
        const result = await res.json();
        if (result.success) {
          setCollaborations(result.data || []);
        }
      }
    } catch (err) {
      console.error("Failed to load collaborations:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    Promise.resolve().then(() => loadCollaborations());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  async function handleStatusUpdate(collabId, status) {
    setActionMessage("");
    try {
      const token = firebaseUser ? await getIdToken() : null;
      const res = await fetch(`/api/collaborations/${collabId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ status }),
      });
      const result = await res.json();
      if (result.success) {
        setActionMessage(`Collaboration updated to "${status}".`);
        loadCollaborations();
      } else {
        setActionMessage(result.message || "Could not update collaboration.");
      }
    } catch {
      setActionMessage("Network error while updating collaboration.");
    }
  }

  function handleOpenDemoPayment(collab) {
    setActionMessage("");
    setPaymentCollab(collab);
  }

  return (
    <div className="min-h-screen bg-[#E6E3D6] text-[#22201E]">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <DashboardHeader onMenuClick={() => setIsSidebarOpen(true)} />

      <main className="px-4 pb-12 pt-24 sm:px-6 lg:pl-[270px] lg:pr-8">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[#22201E]">
              Collaborations
            </h2>
            <p className="mt-1 text-xs text-[#777368]">
              Track active campaigns, review creator deliverables, and manage completion.
            </p>
          </div>
          <Link
            href="/dashboard/discover-creators"
            className="inline-flex items-center justify-center rounded-lg bg-[#22201E] px-4 py-2 text-xs font-medium text-[#F1EFE6] hover:bg-[#3A3834]"
          >
            Find More Creators
          </Link>
        </div>

        {actionMessage && (
          <div className="mb-5 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] px-4 py-3 text-xs text-[#22201E]">
            {actionMessage}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-8 text-center text-xs text-[#777368]">
            Loading collaborations...
          </div>
        ) : collaborations.length === 0 ? (
          <div className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-10 text-center">
            <Handshake size={28} className="mx-auto text-[#777368]" />
            <h3 className="mt-3 text-base font-semibold text-[#22201E]">
              No active collaborations yet
            </h3>
            <p className="mx-auto mt-1 max-w-md text-xs text-[#777368]">
              Once your campaign request is reviewed by Admin and accepted by the creator,
              your confirmed collaboration will appear here.
            </p>
            <Link
              href="/dashboard/requests"
              className="mt-5 inline-flex rounded-lg bg-[#22201E] px-4 py-2 text-xs font-medium text-[#F1EFE6]"
            >
              View My Requests
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {collaborations.map((collab) => (
              <div
                key={collab._id}
                className="rounded-2xl border border-[#D4D0C3] bg-[#F1EFE6] p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                          STATUS_STYLES[collab.status] || "bg-[#E3E0D5] text-[#22201E]"
                        }`}
                      >
                        {collab.status}
                      </span>
                      <span className="text-[11px] text-[#777368]">
                        Creator: {collab.creatorName || "Assigned Creator"}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-semibold text-[#22201E]">
                      {collab.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#777368]">
                      Deliverables: {collab.deliverables || "As per campaign brief"}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#777368]">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-[#ECEAE2] px-2.5 py-1.5">
                      <CalendarDays size={13} />
                      {collab.deadline
                        ? new Date(collab.deadline).toLocaleDateString("en-IN")
                        : "Flexible"}
                    </span>
                    {collab.budget ? (
                      <span className="rounded-lg bg-[#ECEAE2] px-2.5 py-1.5 font-medium text-[#22201E]">
                        ₹{Number(collab.budget).toLocaleString("en-IN")}
                      </span>
                    ) : null}
                  </div>
                </div>

                {collab.submittedContentUrl && (
                  <div className="mt-4 rounded-xl border border-[#D4D0C3] bg-[#F7F6F0] p-3">
                    <p className="text-[11px] font-medium text-[#777368]">
                      Submitted Deliverable
                    </p>
                    <a
                      href={collab.submittedContentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[#22201E] underline"
                    >
                      View Deliverable <ExternalLink size={12} />
                    </a>
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E3E0D5] pt-4">
                  {collab.status === "Deliverables Submitted" && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStatusUpdate(collab._id, "Completed")}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#39734D] px-3 py-1.5 text-xs font-medium text-white hover:opacity-90"
                      >
                        <CheckCircle2 size={14} /> Approve &amp; Complete
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleStatusUpdate(collab._id, "Revision Requested")
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4D0C3] bg-[#F7F6F0] px-3 py-1.5 text-xs font-medium text-[#22201E] hover:bg-[#ECEAE2]"
                      >
                        <Clock size={14} /> Request Revision
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => handleOpenDemoPayment(collab)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4D0C3] bg-[#ECEAE2] px-3 py-1.5 text-xs font-medium text-[#22201E] hover:bg-[#E3E0D5]"
                  >
                    <CreditCard size={14} /> Pay (Demo)
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {paymentCollab && (
          <DemoPaymentModal
            collaboration={paymentCollab}
            getIdToken={getIdToken}
            onClose={() => setPaymentCollab(null)}
            onSuccess={(payment) => {
              setActionMessage(
                `Demo payment of ₹${Number(payment.amount).toLocaleString("en-IN")} completed (${payment.razorpayPaymentId}).`
              );
            }}
          />
        )}
      </main>
    </div>
  );
}
