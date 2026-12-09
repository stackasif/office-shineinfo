
import { ArrowUpRight } from "lucide-react";

export default function QuickOverview({ items, activity }) {
  return (
    <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5">
      {/* Card Header */}
      <h3 className="text-sm font-semibold text-[#22201E]">
        Quick Overview
      </h3>

      <p className="mt-1 text-[10px] text-[#777368]">
        Marketplace activity summary
      </p>

      {/* Overview Items */}
      <div className="mt-6 space-y-5">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-3 border-b border-[#D4D0C3] pb-4 last:border-0 last:pb-0"
          >
            <p className="text-[11px] text-[#777368]">
              {item.label}
            </p>

            <span className="text-[10px] font-semibold text-[#22201E]">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      {/* Marketplace Activity */}
      <div className="mt-7 rounded-lg bg-[#E3E0D5] p-4">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold text-[#22201E]">
            Marketplace Activity
          </p>

          <ArrowUpRight size={16} className="text-[#777368]" />
        </div>

        <p className="mt-2 text-[24px] font-semibold text-[#22201E]">
          {activity.percentage}
        </p>

        <p className="mt-1 text-[10px] text-[#777368]">
          {activity.description}
        </p>
      </div>
    </div>
  );
}
