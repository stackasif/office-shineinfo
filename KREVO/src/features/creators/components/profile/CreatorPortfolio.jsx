
"use client";

import { useMemo, useState, useEffect } from "react";
import { Play, Eye, X, Video } from "lucide-react";

const demoPortfolio = [
  {
    id: "demo-1",
    type: "video",
    title: "Product Showcase Reel",
    views: "24.5K",
    thumbnail:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=85",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: "demo-2",
    type: "video",
    title: "Lifestyle Reel",
    views: "18.2K",
    thumbnail:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=700&q=85",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: "demo-3",
    type: "video",
    title: "Brand Campaign",
    views: "32.1K",
    thumbnail:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&q=85",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
  {
    id: "demo-4",
    type: "video",
    title: "Fashion Reel",
    views: "15.4K",
    thumbnail:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700&q=85",
    video:
      "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  },
];

export default function CreatorPortfolio({ portfolio = [] }) {
  const [selectedItem, setSelectedItem] = useState(null);

  const portfolioItems = useMemo(() => {
    if (!Array.isArray(portfolio)) {
      return demoPortfolio;
    }

    const videoItems = portfolio
      .filter((item) => item.type === "video" || item.video)
      .slice(0, 4)
      .map((item, index) => ({
        ...item,
        id: item.id || `portfolio-${index}`,
        type: "video",
        title: item.title || "Creator Video",
        views: item.views || "—",
        thumbnail:
          item.thumbnail ||
          item.image ||
          "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700&q=85",
      }));

    return videoItems.length > 0 ? videoItems : demoPortfolio;
  }, [portfolio]);

  const isDemoPortfolio =
    !Array.isArray(portfolio) ||
    !portfolio.some((item) => item.type === "video" || item.video);

  // Close modal using Escape key
  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent background scrolling while modal is open
  useEffect(() => {
    if (!selectedItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedItem]);

  return (
    <>
      <section className="mt-5 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-4 sm:mt-6 sm:p-6 lg:p-7">

        {/* Section Header */}
        <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold">
              Creator Portfolio
            </h2>

            <p className="mt-1 text-xs text-[#77746C]">
              Watch videos created by this creator.
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-[#E6E3D6] px-3 py-1.5 text-xs text-[#77746C]">
            {portfolioItems.length} Videos
          </span>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">

          {portfolioItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedItem(item)}
              aria-label={`Play ${item.title}`}
              className="group min-w-0 overflow-hidden rounded-xl bg-[#E6E3D6] text-left transition-all duration-300 hover:-translate-y-1 hover:bg-[#DAD7CB]"
            >

              {/* Video Thumbnail */}
              <div className="relative aspect-[4/5] overflow-hidden bg-[#DAD7CB]">

                <img
                  src={item.thumbnail}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/30" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#22201E] shadow-lg transition-transform duration-300 group-hover:scale-110 sm:h-12 sm:w-12">
                    <Play size={19} fill="currentColor" />
                  </div>
                </div>

                {/* Video Icon */}
                <div className="absolute right-3 top-3 rounded-md bg-black/50 p-2 text-white">
                  <Video size={15} />
                </div>

                {/* Views */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-medium text-white">
                  <Eye size={14} />
                  {item.views}
                </div>

              </div>

              {/* Video Title */}
              <div className="p-3">
                <p className="truncate text-xs font-semibold text-[#34322E]">
                  {item.title}
                </p>
              </div>

            </button>
          ))}

        </div>

        {/* Demo Notice */}
        {isDemoPortfolio && (
          <p className="mt-4 text-[10px] text-[#99958B]">
            Illustrative portfolio content for demonstration purposes.
          </p>
        )}

      </section>

      {/* Video Preview Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-5"
          onClick={() => setSelectedItem(null)}
        >

          <div
            className="relative max-h-[calc(100dvh-1.5rem)] w-full max-w-3xl overflow-y-auto rounded-xl bg-[#ECEAE2] p-3 sm:max-h-[calc(100dvh-2.5rem)] sm:rounded-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close video preview"
              className="absolute right-5 top-5 z-10 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-black"
            >
              <X size={18} />
            </button>

            {/* Video Player */}
            <div className="flex max-h-[65dvh] justify-center overflow-hidden rounded-xl bg-black sm:max-h-[70dvh]">

              {selectedItem.video ? (
                <video
                  key={selectedItem.id}
                  src={selectedItem.video}
                  poster={selectedItem.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[65dvh] w-full object-contain sm:max-h-[70dvh]"
                />
              ) : (
                <div className="relative flex w-full items-center justify-center">
                  <img
                    src={selectedItem.thumbnail}
                    alt={selectedItem.title}
                    className="max-h-[65dvh] w-full object-contain"
                  />

                  <p className="absolute bottom-4 left-0 right-0 text-center text-xs text-white">
                    Video preview is not available.
                  </p>
                </div>
              )}

            </div>

            {/* Video Information */}
            <div className="px-1 pt-3 sm:pt-4">
              <h3 className="break-words text-sm font-semibold text-[#22201E]">
                {selectedItem.title}
              </h3>
            </div>

          </div>
        </div>
      )}

    </>
  );
}
