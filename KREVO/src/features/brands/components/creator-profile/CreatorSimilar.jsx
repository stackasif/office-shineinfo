
import Link from "next/link";
import { creators } from "../../data/creatorsData";

export default function CreatorSimilar({ creator }) {
  const similarCreators = creators
    .filter(
      (item) =>
        item.slug !== creator.slug &&
        item.category === creator.category
    )
    .slice(0, 3);

  return (
    <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
      <div className="mb-6">
        <h2 className="text-lg font-semibold">Similar Creators</h2>
        <p className="mt-1 text-xs text-[#77746C]">
          Discover more creators from the same category.
        </p>
      </div>

      {similarCreators.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {similarCreators.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex items-center gap-4 rounded-xl bg-[#E6E3D6] p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-[#DAD7CB]"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-25 w-25 shrink-0 rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
              />

              <div className="min-w-0">
                <h3 className="truncate text-sm font-semibold text-[#34322E]">
                  {item.name}
                </h3>

                <p className="mt-1 text-xs text-[#77746C]">
                  {item.category}
                </p>

                <p className="mt-2 text-xs font-medium text-[#34322E]">
                  {item.followersDisplay}
                </p>

                <span className="mt-2 inline-block text-[11px] font-medium text-[#77746C] transition-colors group-hover:text-[#22201E]">
                  View Profile →
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-[#E6E3D6] p-5 text-center text-xs text-[#77746C]">
          No similar creators found yet.
        </p>
      )}
    </section>
  );
}
