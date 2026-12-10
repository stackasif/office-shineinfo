
"use client";

export default function RequestDetailsPanel({
  request,
  onNotesChange,
  onApprove,
  onRequestInfo,
  onReject,
}) {
  if (!request) {
    return (
      <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-4">
        <p className="text-center text-sm text-[#777368]">
          Select a request to view details.
        </p>
      </div>
    );
  }

  // Check current request status
  const isApproved = request.status === "Approved for Coordination";
  const isAwaitingResponse =
    request.status === "Awaiting Creator Response";
  const isRejected = request.status === "Rejected";

  const buttonStyle =
    "w-full rounded-lg px-3 py-2.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="min-w-0 rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-4">

      {/* Header */}
      <div className="mb-4 border-b border-[#D4D0C3] pb-3">
        <p className="text-[10px] font-semibold tracking-wider text-[#777368]">
          REQUEST DETAILS
        </p>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#22201E]">
            {request.id}
          </h2>

          <span className="rounded-full bg-[#E3E0D5] px-2.5 py-1 text-[10px] font-medium text-[#625A3A]">
            {request.status}
          </span>
        </div>

        <p className="mt-1 text-xs text-[#777368]">
          {request.campaignTitle}
        </p>
      </div>

      {/* Brand and Creator */}
      <div className="mb-4 grid grid-cols-2 gap-3">
        <div className="min-w-0">
          <p className="mb-1 text-[10px] font-medium text-[#777368]">
            BRAND
          </p>

          <p className="break-words text-sm font-semibold text-[#22201E]">
            {request.brand}
          </p>

          <p className="mt-1 text-[10px] text-[#777368]">
            {request.brandStatus || "Status unavailable"}
          </p>
        </div>

        <div className="min-w-0">
          <p className="mb-1 text-[10px] font-medium text-[#777368]">
            CREATOR
          </p>

          <p className="break-words text-sm font-semibold text-[#22201E]">
            {request.creator}
          </p>

          <p className="mt-1 text-[10px] text-[#777368]">
            {request.creatorCategory || "Category unavailable"}
            {request.creatorFollowers
              ? ` · ${request.creatorFollowers}`
              : ""}
          </p>
        </div>
      </div>

      {/* Campaign Information */}
      <div className="mb-4 border-t border-[#D4D0C3] pt-3">
        <p className="mb-2 text-[10px] font-semibold tracking-wide text-[#777368]">
          CAMPAIGN INFORMATION
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm font-medium text-[#22201E]">
            {request.serviceType}
          </p>

          <p className="text-[10px] text-[#777368]">
            Deadline: {request.deadline}
          </p>
        </div>

        <p className="mt-2 break-words text-xs leading-5 text-[#777368]">
          {request.brief || "No campaign brief available."}
        </p>
      </div>

      {/* Internal Notes */}
      <div className="mb-4">
        <label
          htmlFor="internal-notes"
          className="mb-1.5 block text-xs font-semibold text-[#22201E]"
        >
          Internal Notes
        </label>

        <textarea
          id="internal-notes"
          value={request.internalNotes || ""}
          onChange={(e) => onNotesChange(e.target.value)}
          placeholder="Write internal notes..."
          rows={3}
          className="w-full resize-y rounded-lg border border-[#D4D0C3] bg-[#E6E3D6] p-3 text-xs leading-5 text-[#22201E] outline-none placeholder:text-[#777368] focus:border-[#777368]"
        />

        <p className="mt-1 text-[10px] text-[#777368]">
          These notes are for internal admin use only.
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-2">

        <button
          type="button"
          onClick={onApprove}
          disabled={isApproved || isRejected}
          className={`${buttonStyle} bg-[#22201E] text-[#E6E3D6] hover:bg-[#3A3834]`}
        >
          {isApproved ? "Already Approved" : "Approve for Coordination"}
        </button>

        <button
          type="button"
          onClick={onRequestInfo}
          disabled={isAwaitingResponse || isRejected}
          className={`${buttonStyle} border border-[#D4D0C3] bg-[#E3E0D5] text-[#22201E] hover:bg-[#DCD9CE]`}
        >
          {isAwaitingResponse
            ? "Awaiting Creator Response"
            : "Request More Information"}
        </button>

        <button
          type="button"
          onClick={onReject}
          disabled={isRejected}
          className={`${buttonStyle} border border-[#D4D0C3] text-[#A45E50] hover:bg-[#EADBD7]`}
        >
          {isRejected ? "Request Rejected" : "Reject Request"}
        </button>

      </div>
    </div>
  );
}
