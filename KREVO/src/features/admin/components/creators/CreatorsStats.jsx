
import { FiUsers, FiTrendingUp } from "react-icons/fi";

export default function CreatorsStats({ creators }) {
  const totalCreators = creators.length;

  const instagramCreators = creators.filter(
    (creator) => creator.platform === "Instagram"
  ).length;

  const totalFollowers = creators.reduce(
    (total, creator) => total + (creator.followers || 0),
    0
  );

  const stats = [
    {
      label: "Total Creators",
      value: totalCreators,
      icon: FiUsers,
    },
    {
      label: "Instagram Creators",
      value: instagramCreators,
      icon: FiUsers,
    },
    {
      label: "Combined Followers",
      value: `${totalFollowers.toFixed(1)}K`,
      icon: FiTrendingUp,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs text-[#777368]">{stat.label}</p>

              <Icon size={18} className="text-[#777368]" />
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-[#22201E]">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
}
