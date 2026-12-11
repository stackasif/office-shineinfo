
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { creators } from "../../data/creatorsData";

function getCategoryKey(category = "") {
  const value = category.toLowerCase();

  if (value.includes("beauty") || value.includes("skin")) {
    return "beauty";
  }

  if (
    value.includes("fashion") ||
    value.includes("apparel") ||
    value.includes("jewellery")
  ) {
    return "fashion";
  }

  if (value.includes("food") || value.includes("beverage")) {
    return "food";
  }

  if (
    value.includes("fitness") ||
    value.includes("sport") ||
    value.includes("health")
  ) {
    return "fitness";
  }

  if (value.includes("travel") || value.includes("hospitality")) {
    return "travel";
  }

  if (
    value.includes("tech") ||
    value.includes("electronic") ||
    value.includes("gadget")
  ) {
    return "technology";
  }

  return "lifestyle";
}

function normalizeName(name = "") {
  return name.toLowerCase().trim().replace(/\s+/g, " ");
}

export default function CreatorSimilar({ creator }) {
  const pathname = usePathname();

  const isAdmin = pathname.startsWith("/admin");

  const creatorCategory = getCategoryKey(creator.category);
  const currentCreatorName = normalizeName(creator.name);

  // Find similar creators
  const similarCreators = creators
    .filter((item) => {
      const isSameCategory =
        getCategoryKey(item.category) === creatorCategory;

      const isNotCurrentCreator =
        item.slug !== creator.slug &&
        normalizeName(item.name) !== currentCreatorName;

      return isSameCategory && isNotCurrentCreator;
    })
    .filter((item, index, array) => {
      const currentName = normalizeName(item.name);

      return (
        array.findIndex(
          (creatorItem) => normalizeName(creatorItem.name) === currentName
        ) === index
      );
    })
    .slice(0, 3);

  return (
    <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
      {/* Section Header */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-[#34322E]">
          Similar Creators
        </h2>

        <p className="mt-1 text-xs text-[#77746C]">
          Discover more creators from the same category.
        </p>
      </div>

      {/* Similar Creator Cards */}
      {similarCreators.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {similarCreators.map((item) => {
            const profileUrl = isAdmin
              ? `/admin/creators/${item.id}`
              : item.href || `/dashboard/creators/${item.slug}`;

            return (
              <Link
                key={item.id}
                href={profileUrl}
                className="group flex items-center gap-4 rounded-xl border border-[#DAD7CB] bg-[#E6E3D6] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#BDB9AB]"
              >
                {/* Creator Image */}
                <img
                  src={item.image}
                  alt={item.alt || item.name}
                  className="h-25 w-25 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
                />

                {/* Creator Details */}
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-[#34322E]">
                    {item.name}
                  </h3>

                  <p className="mt-1 truncate text-xs text-[#77746C]">
                    {item.category}
                  </p>

                  <p className="mt-2 text-xs font-medium text-[#34322E]">
                    {item.followersDisplay || "—"} Followers
                  </p>

                  <span className="mt-2 inline-block text-[11px] font-medium text-[#77746C] transition-colors group-hover:text-[#22201E]">
                    View Profile →
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <p className="rounded-xl bg-[#E6E3D6] p-5 text-center text-xs text-[#77746C]">
          No similar creators found yet.
        </p>
      )}
    </section>
  );
}
