
import {
  Building2,
  CheckCircle2,
  Clock3,
  Ban,
} from "lucide-react";

export default function BrandsStats({ brands }) {
  // Calculate brand statistics
  const totalBrands = brands.length;

  const activeBrands = brands.filter(
    (brand) => brand.status === "Active"
  ).length;

  const pendingBrands = brands.filter(
    (brand) => brand.status === "Pending"
  ).length;

  const suspendedBrands = brands.filter(
    (brand) => brand.status === "Suspended"
  ).length;

  // Statistics card data
  const stats = [
    {
      title: "Total Brands",
      value: totalBrands,
      icon: Building2,
    },
    {
      title: "Active Brands",
      value: activeBrands,
      icon: CheckCircle2,
    },
    {
      title: "Pending Approval",
      value: pendingBrands,
      icon: Clock3,
    },
    {
      title: "Suspended Brands",
      value: suspendedBrands,
      icon: Ban,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-[#777368]">
                {stat.title}
              </p>

              <div className="rounded-lg bg-[#E3E0D5] p-2.5 text-[#22201E]">
                <Icon size={18} />
              </div>
            </div>

            <h3 className="mt-3 text-3xl font-semibold text-[#22201E]">
              {stat.value}
            </h3>
          </div>
        );
      })}
    </div>
  );
}
