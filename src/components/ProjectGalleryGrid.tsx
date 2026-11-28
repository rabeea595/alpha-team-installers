import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, Maximize2, ArrowRight } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryCategory, GalleryItem } from '@/src/data/gallery';
import { SmoothImage } from './SmoothImage';
import { MotionCard3D } from './MotionCard3D';

interface ProjectGalleryGridProps {
  limit?: number;
  showFilters?: boolean;
}

export function ProjectGalleryGrid({ limit, showFilters = true }: ProjectGalleryGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const displayedItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  useEffect(() => {
    if (!lightboxItem) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = displayedItems.findIndex((i) => i.id === lightboxItem?.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % displayedItems.length
            : (idx - 1 + displayedItems.length) % displayedItems.length;
        setLightboxItem(displayedItems[nextIdx]);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem, displayedItems]);

  const navigateLightbox = (dir: 1 | -1) => {
    if (!lightboxItem) return;
    const idx = displayedItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + displayedItems.length) % displayedItems.length;
    setLightboxItem(displayedItems[nextIdx]);
  };

  return (
    <div>
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter drywall gallery by category"
          className="flex flex-wrap items-center gap-1.5 mb-8 p-1.5 bg-[#E6EDF5] rounded-xl w-fit"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-white text-[#162235] shadow-sm'
                    : 'text-[#546375] hover:text-[#162235]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedItems.map((item) => (
          <MotionCard3D key={item.id} className="flex">
            <article className="group w-full bg-white border border-[#DCE4EE] rounded-xl overflow-hidden flex flex-col hover:border-[#365E84]/55 transition-colors">
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                aria-label={`Inspect larger image: ${item.title}`}
                className="relative aspect-[4/3] overflow-hidden bg-[#162235] text-left focus-visible:outline-2 focus-visible:outline-[#365E84]"
              >
                <SmoothImage
                  asset={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#162235]/75 via-[#162235]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                  <span className="text-xs font-semibold text-white">View larger photo</span>
                  <Maximize2 className="w-4 h-4 text-white" aria-hidden="true" />
                </div>
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#546375] mb-1">
                    {item.category} · {item.cityReference}
                  </p>
                  <h3 className="text-lg font-bold text-[#162235] leading-snug">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#546375]">{item.caption}</p>
                </div>
                <div className="pt-3 border-t border-[#DCE4EE] flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#546375]">{item.scopeSummary}</span>
                  <Link
                    to={item.serviceSlug}
                    className="inline-flex items-center gap-1 font-semibold text-[#365E84] hover:text-[#162235] whitespace-nowrap shrink-0"
                  >
                    <span>Service</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          </MotionCard3D>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#0F1826]/85 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl max-w-4xl w-full overflow-hidden shadow-2xl border border-[#DCE4EE]"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#DCE4EE]">
              <div>
                <p className="text-xs text-[#546375]">
                  {lightboxItem.category} · {lightboxItem.cityReference}
                </p>
                <h3 className="text-base sm:text-lg font-bold text-[#162235]">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxItem(null)}
                className="w-10 h-10 flex items-center justify-center rounded-lg border border-[#DCE4EE] text-[#162235] hover:bg-[#F3F6FA]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#162235] max-h-[65vh] flex items-center justify-center overflow-hidden">
              <SmoothImage
                asset={lightboxItem.image}
                alt={lightboxItem.alt}
                className="w-full max-h-[65vh] object-contain"
              />
              {displayedItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous project image"
                    onClick={() => navigateLightbox(-1)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next project image"
                    onClick={() => navigateLightbox(1)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
              <p className="text-sm text-[#546375]">{lightboxItem.caption}</p>
              <Link
                to="/contact-us/"
                onClick={() => setLightboxItem(null)}
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold bg-[#365E84] text-white rounded-full hover:bg-[#284A6B] whitespace-nowrap shrink-0"
              >
                Request Similar Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
