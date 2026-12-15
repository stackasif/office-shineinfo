
"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/features/auth/AuthContext";

import {
  campaignRequests,
  campaignRequestTabs,
} from "../../../features/admin/data/campaignRequestsData";

import RequestStatusTabs from "../../../features/admin/components/campaign-requests/RequestStatusTabs";
import RequestFilters from "../../../features/admin/components/campaign-requests/RequestFilters";
import RequestsTable from "../../../features/admin/components/campaign-requests/RequestsTable";
import RequestDetailsPanel from "../../../features/admin/components/campaign-requests/RequestDetailsPanel";

import Toast from "../../../features/admin/components/shared/Toast";
import ConfirmModal from "../../../features/admin/components/shared/ConfirmModal";

export default function CampaignRequestsPage() {
  const { firebaseUser, getIdToken } = useAuth();
  const [requests, setRequests] = useState(campaignRequests);

  const [activeStatus, setActiveStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState("All");
  const [selectedRequestId, setSelectedRequestId] = useState("KR-1024");

  useEffect(() => {
    async function loadFromApi() {
      if (!firebaseUser) return;
      try {
        const token = await getIdToken();
        const res = await fetch("/api/requests", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const result = await res.json();
          if (result.success && Array.isArray(result.data) && result.data.length > 0) {
            const mapped = result.data.map((r) => ({
              id: r.requestCode || r._id,
              _id: r._id,
              brand: r.brandName || "Brand",
              creator: r.creatorName || "Creator",
              serviceType: r.selectedService?.name || "UGC Video",
              campaignTitle: r.campaignTitle,
              budget: `₹${Number(r.budget || 0).toLocaleString("en-IN")}`,
              status: r.status,
              deadline: r.requestedDeadline
                ? new Date(r.requestedDeadline).toLocaleDateString("en-IN")
                : "Flexible",
              submittedAt: new Date(r.createdAt).toLocaleDateString("en-IN"),
              date: new Date(r.createdAt).toLocaleDateString("en-IN"),
              brief: r.campaignBrief,
              adminNotes: r.adminNotes || "",
              internalNotes: r.adminNotes || "",
            }));
            setRequests(mapped);
            setSelectedRequestId(mapped[0].id);
          }
        }
      } catch (err) {
        console.error("Failed to load requests from API:", err);
      }
    }
    loadFromApi();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [firebaseUser]);

  // Toast state
  const [toast, setToast] = useState({
    message: "",
    type: "success",
  });

  // Confirmation modal state
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);

  // Calculate status counts dynamically
  const statusTabsWithCounts = campaignRequestTabs.map((tab) => {
    const count =
      tab.status === "All"
        ? requests.length
        : requests.filter((request) => request.status === tab.status).length;

    return {
      ...tab,
      count,
    };
  });

  // Find selected request
  const selectedRequest = requests.find(
    (request) => request.id === selectedRequestId
  );

  // Filter campaign requests
  const filteredRequests = requests.filter((request) => {
    const searchText = searchQuery.toLowerCase();

    const matchesSearch =
      request.id.toLowerCase().includes(searchText) ||
      request.brand.toLowerCase().includes(searchText) ||
      request.creator.toLowerCase().includes(searchText) ||
      request.campaignTitle.toLowerCase().includes(searchText);

    const matchesStatus =
      activeStatus === "All" || request.status === activeStatus;

    const matchesService =
      selectedService === "All" ||
      request.serviceType === selectedService;

    return matchesSearch && matchesStatus && matchesService;
  });

  // Update selected request
  async function updateSelectedRequest(field, value) {
    setRequests((previousRequests) =>
      previousRequests.map((request) => {
        if (request.id === selectedRequestId) {
          return {
            ...request,
            [field]: value,
          };
        }

        return request;
      })
    );

    if (firebaseUser && selectedRequest?._id) {
      try {
        const token = await getIdToken();
        const payloadField = field === "internalNotes" ? "adminNotes" : field;
        await fetch(`/api/requests/${selectedRequest._id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ [payloadField]: value }),
        });
      } catch (err) {
        console.error("Failed to sync request update:", err);
      }
    }
  }

  // Show toast notification
  function showToast(message, type = "success") {
    setToast({
      message,
      type,
    });
  }

  // Approve request
  function handleApprove() {
    if (!selectedRequest) return;

    updateSelectedRequest("status", "Approved for Coordination");

    showToast("Request approved for coordination.");
  }

  // Request more information
  function handleRequestInfo() {
    if (!selectedRequest) return;

    updateSelectedRequest("status", "Awaiting Creator Response");

    showToast("Request moved to Awaiting Creator Response.", "info");
  }

  // Open reject confirmation modal
  function handleReject() {
    if (!selectedRequest) return;

    setIsRejectModalOpen(true);
  }

  // Confirm request rejection
  function confirmReject() {
    if (!selectedRequest) return;

    updateSelectedRequest("status", "Rejected");

    setIsRejectModalOpen(false);

    showToast("Campaign request rejected.", "error");
  }

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-semibold text-[#22201E]">
          Request Coordination Queue
        </h1>

        <p className="mt-2 text-sm text-[#777368]">
          Review campaign requests and manage their coordination.
        </p>
      </div>

      {/* Coordination Notice */}
      <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-4">
        <p className="text-sm font-medium text-[#22201E]">
          Manual Admin Coordination
        </p>

        <p className="mt-1 text-sm text-[#777368]">
          Review each request and coordinate with brands and creators manually.
        </p>
      </div>

      {/* Status Tabs */}
      <RequestStatusTabs
        tabs={statusTabsWithCounts}
        activeStatus={activeStatus}
        onStatusChange={setActiveStatus}
      />

      {/* Search and Filters */}
      <RequestFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedService={selectedService}
        setSelectedService={setSelectedService}
      />

      {/* Table and Details */}
      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(320px,380px)] 2xl:gap-8">

        {/* Requests Table */}
        <div className="min-w-0 w-full">
          <RequestsTable
            requests={filteredRequests}
            selectedRequestId={selectedRequestId}
            onSelectRequest={setSelectedRequestId}
          />
        </div>

        {/* Request Details */}
        <div className="min-w-0 w-full">
          <RequestDetailsPanel
            request={selectedRequest}
            onNotesChange={(value) =>
              updateSelectedRequest("internalNotes", value)
            }
            onApprove={handleApprove}
            onRequestInfo={handleRequestInfo}
            onReject={handleReject}
          />
        </div>

      </div>

      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() =>
          setToast({
            message: "",
            type: "success",
          })
        }
      />

      {/* Reject Confirmation Modal */}
      <ConfirmModal
        isOpen={isRejectModalOpen}
        title="Reject Campaign Request?"
        message={`Are you sure you want to reject request ${selectedRequest?.id}? This action will update its status to Rejected.`}
        confirmText="Yes, Reject Request"
        cancelText="Cancel"
        onConfirm={confirmReject}
        onClose={() => setIsRejectModalOpen(false)}
      />

    </div>
  );
}
