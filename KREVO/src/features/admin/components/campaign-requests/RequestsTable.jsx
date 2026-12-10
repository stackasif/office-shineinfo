
"use client";

export default function RequestsTable({
  requests,
  selectedRequestId,
  onSelectRequest,
}) {
  // Get badge color according to request status
  function getStatusColor(status) {
    if (status === "New") {
      return "bg-[#E3E0D5] text-[#625A3A]";
    }

    if (status === "Under Review") {
      return "bg-[#E5E2D8] text-[#68604A]";
    }

    if (status === "Awaiting Creator Response") {
      return "bg-[#F0E4D3] text-[#8A6235]";
    }

    if (status === "Approved for Coordination") {
      return "bg-[#DCE6D8] text-[#45613F]";
    }

    if (status === "Rejected") {
      return "bg-[#EADBD7] text-[#8B4940]";
    }

    return "bg-[#E3E0D5] text-[#625A3A]";
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#D4D0C3] bg-[#F1EFE6]">
      <table className="w-full min-w-[850px] text-left">

        {/* Table Heading */}
        <thead className="border-b border-[#D4D0C3] bg-[#E3E0D5]">
          <tr>
            <th className="px-4 py-4 text-xs font-semibold text-[#777368]">
              REQUEST ID
            </th>

            <th className="px-4 py-4 text-xs font-semibold text-[#777368]">
              BRAND & CREATOR
            </th>

            <th className="px-4 py-4 text-xs font-semibold text-[#777368]">
              SERVICE & TITLE
            </th>

            <th className="px-4 py-4 text-xs font-semibold text-[#777368]">
              DEADLINE
            </th>

            <th className="px-4 py-4 text-xs font-semibold text-[#777368]">
              STATUS
            </th>

            <th className="px-4 py-4 text-xs font-semibold text-[#777368]">
              ACTION
            </th>
          </tr>
        </thead>

        {/* Table Data */}
        <tbody>
          {requests.length > 0 ? (
            requests.map((request) => {
              const isSelected = selectedRequestId === request.id;

              return (
                <tr
                  key={request.id}
                  onClick={() => onSelectRequest(request.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelectRequest(request.id);
                    }
                  }}
                  tabIndex={0}
                  aria-selected={isSelected}
                  className={`
                    cursor-pointer border-b border-[#D4D0C3]
                    transition-colors duration-200
                    focus-visible:outline focus-visible:outline-2
                    focus-visible:outline-offset-[-2px]
                    focus-visible:outline-[#777368]
                    ${
                      isSelected
                        ? "bg-[#E3E0D5]"
                        : "hover:bg-[#ECEAE2]"
                    }
                  `}
                >
                  <td className="px-4 py-4 text-sm font-semibold text-[#22201E]">
                    {request.id}
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-sm font-semibold text-[#22201E]">
                      {request.brand}
                    </p>

                    <p className="mt-1 text-xs text-[#777368]">
                      {request.creator}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-sm font-medium text-[#22201E]">
                      {request.campaignTitle}
                    </p>

                    <p className="mt-1 text-xs text-[#777368]">
                      {request.serviceType}
                    </p>
                  </td>

                  <td className="px-4 py-4 text-sm text-[#777368]">
                    {request.deadline}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${getStatusColor(
                        request.status
                      )}`}
                    >
                      {request.status}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onSelectRequest(request.id);
                      }}
                      className="text-[10px] font-semibold text-[#22201E] underline underline-offset-4 hover:text-[#777368]"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td
                colSpan="6"
                className="px-4 py-10 text-center text-sm text-[#777368]"
              >
                No campaign requests found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
