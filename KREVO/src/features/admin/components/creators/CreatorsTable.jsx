
"use client";

import Link from "next/link";
import { FiEye } from "react-icons/fi";

export default function CreatorsTable({ creators }) {
  function getStatusStyle(status) {
    if (status === "Active" || status === "Verified" || status === "Connected") {
      return "bg-[#DCE6D8] text-[#45613F]";
    }

    if (status === "Pending") {
      return "bg-[#F3EAD5] text-[#98783D]";
    }

    if (
      status === "Suspended" ||
      status === "Rejected"
    ) {
      return "bg-[#F0DEDA] text-[#A45E50]";
    }

    return "bg-[#E3E0D5] text-[#777368]";
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#D4D0C3] bg-[#F1EFE6]">
      <table className="w-full min-w-[1200px] text-left">
        <thead className="bg-[#E3E0D5]">
          <tr>
            {[
              "CREATOR",
              "CATEGORY",
              "FOLLOWERS",
              "PLATFORM",
              "SOURCE",
              "VERIFICATION",
              "KYC STATUS",
              "ACCOUNT STATUS",
              "ACTION",
            ].map((heading) => (
              <th
                key={heading}
                className="px-4 py-4 text-xs font-semibold text-[#777368]"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {creators.length > 0 ? (
            creators.map((creator) => (
              <tr
                key={creator.id}
                className="border-t border-[#D4D0C3] transition-colors hover:bg-[#EAE7DC]"
              >
                {/* Creator */}
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={creator.image}
                      alt={creator.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />

                    <div>
                      <p className="text-sm font-medium text-[#22201E]">
                        {creator.name}
                      </p>

                      <p className="text-xs text-[#777368]">
                        {creator.username}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-4 py-4 text-sm text-[#22201E]">
                  {creator.category}
                </td>

                {/* Followers */}
                <td className="px-4 py-4 text-sm text-[#22201E]">
                  {creator.followersDisplay || creator.followers || "—"}
                </td>

                {/* Platform */}
                <td className="px-4 py-4 text-sm text-[#22201E]">
                  {creator.platform || "—"}
                </td>

                {/* Profile Source */}
                <td className="px-4 py-4 text-sm text-[#777368]">
                  {creator.admin.profileSource || "Not Set"}
                </td>

                {/* Verification */}
                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                      creator.admin.verificationStatus
                    )}`}
                  >
                    {creator.admin.verificationStatus || "Not Set"}
                  </span>
                </td>

                {/* KYC Status */}
                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                      creator.admin.kycStatus
                    )}`}
                  >
                    {creator.admin.kycStatus || "Not Set"}
                  </span>
                </td>

                {/* Account Status */}
                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                      creator.admin.accountStatus
                    )}`}
                  >
                    {creator.admin.accountStatus || "Not Set"}
                  </span>
                </td>

                {/* View Creator */}
                <td className="px-4 py-4">
                  <Link
                    href={`/admin/creators/${creator.id}`}
                    title="View Creator"
                    aria-label={`View ${creator.name}`}
                    className="inline-flex rounded-lg p-2 text-[#777368] transition hover:bg-[#DCD9CE] hover:text-[#22201E]"
                  >
                    <FiEye size={17} />
                  </Link>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="9"
                className="px-4 py-10 text-center text-sm text-[#777368]"
              >
                No creators found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
