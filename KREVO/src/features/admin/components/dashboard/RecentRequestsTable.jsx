
import Link from "next/link";

export default function RecentRequestsTable({ requests }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] xl:col-span-2">

      {/* Table Header */}
      <div className="flex items-center justify-between border-b border-[#D4D0C3] px-5 py-4">
        <div>
          <h3 className="text-sm font-semibold text-[#22201E]">
            Recent Campaign Requests
          </h3>

          <p className="mt-1 text-[10px] text-[#777368]">
            Latest brand campaign submissions
          </p>
        </div>

        <Link
          href="/admin/campaign-requests"
          className="text-[11px] font-semibold text-[#22201E] hover:underline"
        >
          View All
        </Link>
      </div>

      {/* Requests Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">

          {/* Table Columns */}
          <thead>
            <tr className="border-b border-[#D4D0C3] text-[10px] text-[#777368]">
              <th className="px-5 py-3 font-medium">Request ID</th>
              <th className="px-5 py-3 font-medium">Brand</th>
              <th className="px-5 py-3 font-medium">Creator</th>
              <th className="px-5 py-3 font-medium">Service</th>
              <th className="px-5 py-3 font-medium">Budget</th>
              <th className="px-5 py-3 font-medium">Submitted</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>

          {/* Table Data */}
          <tbody>
            {requests.map((request) => (
              <tr
                key={request.id}
                className="border-b border-[#D4D0C3] last:border-0 hover:bg-[#E3E0D5]"
              >
                <td className="whitespace-nowrap px-5 py-4 text-[11px] font-semibold text-[#22201E]">
                  {request.id}
                </td>

                <td className="px-5 py-4 text-[11px] font-semibold text-[#22201E]">
                  {request.brand}
                </td>

                <td className="px-5 py-4 text-[11px] text-[#777368]">
                  {request.creator}
                </td>

                <td className="px-5 py-4 text-[11px] text-[#777368]">
                  {request.service}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-[11px] text-[#22201E]">
                  {request.budget}
                </td>

                <td className="whitespace-nowrap px-5 py-4 text-[11px] text-[#777368]">
                  {request.submittedAt}
                </td>

                <td className="px-5 py-4">
                  <span
                    className={`whitespace-nowrap rounded-md px-2 py-1 text-[9px] font-semibold ${
                      request.status === "Approved"
                        ? "bg-[#E0E8DC] text-[#526A4B]"
                        : request.status === "Pending"
                          ? "bg-[#EDE5D3] text-[#8A7140]"
                          : "bg-[#E3E0D5] text-[#777368]"
                    }`}
                  >
                    {request.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}
