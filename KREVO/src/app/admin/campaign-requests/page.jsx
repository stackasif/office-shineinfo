
"use client";

import { useState } from "react";

import {
  campaignRequests,
} from "../../../features/admin/data/campaignRequestsData";

import RequestStatusTabs from "../../../features/admin/components/campaign-requests/RequestStatusTabs";
import RequestFilters from "../../../features/admin/components/campaign-requests/RequestFilters";
import RequestsTable from "../../../features/admin/components/campaign-requests/RequestsTable";
import RequestDetailsPanel from "../../../features/admin/components/campaign-requests/RequestDetailsPanel";

export default function CampaignRequestsPage() {
  // All campaign requests
  const [requests, setRequests] = useState(campaignRequests);

  // Active tab
  const [activeStatus, setActiveStatus] = useState("All");

  // Search and service filter
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedService, setSelectedService] = useState("All");

  // Selected request
  const [selectedRequestId, setSelectedRequestId] = useState("KR-1024");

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
  function updateSelectedRequest(field, value) {
    const updatedRequests = requests.map((request) => {
      if (request.id === selectedRequestId) {
        return {
          ...request,
          [field]: value,
        };
      }

      return request;
    });

    setRequests(updatedRequests);
  }

  // Approve request
  function handleApprove() {
    if (!selectedRequest) return;

    updateSelectedRequest("status", "Approved for Coordination");
    alert("Request approved for coordination.");
  }

  // Request more information
  function handleRequestInfo() {
    if (!selectedRequest) return;

    updateSelectedRequest("status", "Awaiting Creator Response");
    alert("Request moved to Awaiting Creator Response.");
  }

  // Reject request
  function handleReject() {
    if (!selectedRequest) return;

    const confirmReject = confirm(
      "Are you sure you want to reject this request?"
    );

    if (confirmReject) {
      updateSelectedRequest("status", "Rejected");
      alert("Request rejected.");
    }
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

    </div>
  );
}
