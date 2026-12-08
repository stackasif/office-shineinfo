
"use client";

import { campaignRequestTabs } from "../../data/campaignRequestsData";

export default function RequestStatusTabs({
  activeStatus,
  onStatusChange,
}) {
  return (
    <div
      className="flex flex-wrap items-center gap-2 border-b border-[#D4D0C3] pb-4"
      role="tablist"
      aria-label="Filter campaign requests by status"
    >
      {campaignRequestTabs.map((tab) => {
        const isActive = activeStatus === tab.status;

        return (
          <button
            key={tab.status}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onStatusChange(tab.status)}
            className={`
              inline-flex items-center gap-2 rounded-full
              border px-3.5 py-2 text-[11px]
              font-medium transition-colors duration-200
              ${
                isActive
                  ? "border-[#22201E] bg-[#22201E] text-[#F1EFE6]"
                  : "border-[#D4D0C3] bg-[#F1EFE6] text-[#777368] hover:bg-[#E3E0D5] hover:text-[#22201E]"
              }
            `}
          >
            <span>{tab.label}</span>

            <span
              className={`
                rounded-full px-1.5 py-0.5 text-[9px] font-semibold
                ${
                  isActive
                    ? "bg-[#32302E] text-[#F1EFE6]"
                    : "bg-[#E3E0D5] text-[#777368]"
                }
              `}
            >
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
