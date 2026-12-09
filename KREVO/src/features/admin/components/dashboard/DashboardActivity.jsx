
import activities from "../../data/dashboard/dashboardActivityData";

export default function DashboardActivity() {
  return (
    <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5">

      {/* Header */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-[#22201E]">
          Recent Platform Activity
        </h3>

        <p className="mt-1 text-[11px] text-[#777368]">
          Latest updates from across your marketplace
        </p>
      </div>

      {/* Activity List */}
      <div className="space-y-5">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div key={activity.id} className="flex gap-3">

              {/* Activity Icon */}
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E3E0D5]"
                style={{ color: activity.color }}
              >
                <Icon size={17} />
              </div>

              {/* Activity Details */}
              <div className="min-w-0 flex-1">
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <p className="text-xs font-semibold text-[#22201E]">
                    {activity.title}
                  </p>

                  <span className="text-[10px] text-[#969184]">
                    {activity.time}
                  </span>
                </div>

                <p className="mt-1 text-[11px] leading-5 text-[#777368]">
                  {activity.description}
                </p>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
