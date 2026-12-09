
export default function DashboardStats({ stats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 transition duration-200 hover:-translate-y-1"
          >
            {/* Card Information */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] font-medium text-[#777368]">
                  {stat.title}
                </p>

                <h3 className="mt-3 text-3xl font-semibold text-[#22201E]">
                  {stat.value}
                </h3>
              </div>

              {/* Card Icon */}
              <div className="rounded-lg bg-[#E3E0D5] p-2.5 text-[#22201E]">
                <Icon size={19} />
              </div>
            </div>

            {/* Card Change */}
            <p className="mt-4 text-[10px] font-medium text-[#777368]">
              {stat.change}
            </p>
          </div>
        );
      })}
    </div>
  );
}
