
"use client";

import { useMemo, useState } from "react";
import { Play, Eye, X, Image as ImageIcon, Video } from "lucide-react";

const demoPortfolio = [
  {
    id: "demo-1",
    type: "video",
    title: "Product Showcase Reel",
    category: "Product Promotion",
    views: "24.5K",
    thumbnail:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: "demo-2",
    type: "photo",
    title: "Lifestyle Photography",
    category: "Lifestyle",
    views: "12.8K",
    thumbnail:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&q=85",
  },
  {
    id: "demo-3",
    type: "video",
    title: "Daily Lifestyle Reel",
    category: "Lifestyle",
    views: "18.2K",
    thumbnail:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700&q=85",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: "demo-4",
    type: "photo",
    title: "Fashion Editorial",
    category: "Fashion",
    views: "9.6K",
    thumbnail:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=85",
  },
  {
    id: "demo-5",
    type: "video",
    title: "Creative Brand Campaign",
    category: "Brand Campaign",
    views: "32.1K",
    thumbnail:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&q=85",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: "demo-6",
    type: "photo",
    title: "Creative Portrait Shoot",
    category: "Photography",
    views: "15.4K",
    thumbnail:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=700&q=85",
  },
];

export default function CreatorPortfolio({ portfolio = [] }) {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null);

  const portfolioItems = useMemo(() => {
    if (Array.isArray(portfolio) && portfolio.length > 0) {
      return portfolio.map((item, index) => ({
        ...item,
        id: item.id || `portfolio-${index}`,
        type: item.type || (item.video ? "video" : "photo"),
        thumbnail:
          item.thumbnail ||
          item.image ||
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=85",
        title: item.title || "Creator Content",
        views: item.views || "—",
      }));
    }

    return demoPortfolio;
  }, [portfolio]);

  const filteredPortfolio = portfolioItems.filter((item) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Videos") return item.type === "video";
    if (activeFilter === "Photos") return item.type === "photo";
    return true;
  });

  const filters = [
    { label: "All", count: portfolioItems.length },
    {
      label: "Videos",
      count: portfolioItems.filter((item) => item.type === "video").length,
    },
    {
      label: "Photos",
      count: portfolioItems.filter((item) => item.type === "photo").length,
    },
  ];

  return (
    <>
      <section className="mt-6 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
        {/* Section Header */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold">Creator Portfolio</h2>
            <p className="mt-1 text-xs text-[#77746C]">
              Explore videos and photos created by this creator.
            </p>
          </div>

          <span className="w-fit rounded-full bg-[#E6E3D6] px-3 py-1.5 text-xs text-[#77746C]">
            {portfolioItems.length} Projects
          </span>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap items-center gap-2 border-b border-[#DAD7CB] pb-4">
          {filters.map((filter) => (
            <button
              key={filter.label}
              type="button"
              onClick={() => setActiveFilter(filter.label)}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors ${
                activeFilter === filter.label
                  ? "bg-[#22201E] text-white"
                  : "bg-[#E6E3D6] text-[#77746C] hover:bg-[#DAD7CB]"
              }`}
            >
              {filter.label}
              <span className="ml-2 opacity-70">{filter.count}</span>
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredPortfolio.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              className="group relative overflow-hidden rounded-xl bg-[#DAD7CB] text-left"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/30" />

                {/* Video Play Icon */}
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#22201E] shadow-lg">
                      <Play size={18} fill="currentColor" />
                    </div>
                  </div>
                )}

                {/* Content Type */}
                <div className="absolute right-3 top-3 rounded-md bg-black/45 p-2 text-white">
                  {item.type === "video" ? (
                    <Video size={15} />
                  ) : (
                    <ImageIcon size={15} />
                  )}
                </div>

                {/* Views */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium text-white">
                  <Eye size={14} />
                  {item.views}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-3">
                <p className="truncate text-xs font-semibold text-[#34322E]">
                  {item.title}
                </p>
                <p className="mt-1 text-[10px] text-[#77746C]">
                  {item.category || (item.type === "video" ? "Video" : "Photo")}
                </p>
              </div>
            </button>
          ))}
        </div>

        {filteredPortfolio.length === 0 && (
          <div className="py-12 text-center text-sm text-[#77746C]">
            No content available in this category.
          </div>
        )}

        {/* Demo Notice */}
        {portfolio.length === 0 && (
          <p className="mt-5 text-[10px] text-[#99958B]">
            Sample portfolio content for demonstration purposes only.
          </p>
        )}
      </section>

      {/* Preview Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-[#ECEAE2] p-3 sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X size={18} />
            </button>

            <div className="flex max-h-[70vh] justify-center overflow-hidden rounded-xl bg-black">
              {selectedItem.type === "video" && selectedItem.video ? (
                <video
                  src={selectedItem.video}
                  poster={selectedItem.thumbnail}
                  controls
                  autoPlay
                  className="max-h-[70vh] w-full object-contain"
                />
              ) : (
                <img
                  src={selectedItem.thumbnail}
                  alt={selectedItem.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              )}
            </div>

            <div className="px-1 pt-4">
              <h3 className="text-sm font-semibold text-[#22201E]">
                {selectedItem.title}
              </h3>
              <p className="mt-1 text-xs text-[#77746C]">
                {selectedItem.category || "Creator Content"}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
