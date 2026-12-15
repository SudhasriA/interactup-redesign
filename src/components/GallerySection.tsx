import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, Image as ImageIcon, Play, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/interactupData';
import type { GalleryItem } from '../types/interactup';

const GALLERY_FILTERS = [
  { id: 'all', label: 'All Archive' },
  { id: 'talks', label: 'Leader Talks' },
  { id: 'debates', label: 'Debates & Battles' },
  { id: 'videos', label: 'Reels & Clips' },
  { id: 'workshops', label: 'Workshops & Meetups' },
] as const;

export function GallerySection() {
  const [filter, setFilter] = useState<(typeof GALLERY_FILTERS)[number]['id']>('all');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="py-16 lg:py-24 border-t border-[var(--border-light)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-wider text-[var(--brand-violet)] mb-2">
            COMMUNITY LIVE ARCHIVE
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)] mb-4">
            THE LIVE EXPERIENCE GALLERY
          </h2>
          <p className="text-base sm:text-lg text-[var(--ink-muted)] leading-relaxed">
            Real-life glimpses of our masterclasses, mock presses, debate battles, and offline
            networking chapters.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10">
          {GALLERY_FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--ink)] text-[var(--surface)] shadow-sm'
                    : 'bg-[var(--surface-raised)] text-[var(--ink-muted)] border border-[var(--border-light)] hover:text-[var(--ink)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Responsive Editorial Media Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              onClick={() => setLightboxItem(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setLightboxItem(item);
                }
              }}
              className="editorial-card editorial-card-interactive overflow-hidden cursor-pointer group flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                {item.type === 'video' ? (
                  <>
                    <video
                      src={item.src}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-center justify-center">
                      <span className="w-12 h-12 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </div>
                  </>
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                )}

                <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/65 backdrop-blur-xs text-white">
                  {item.type === 'video' ? (
                    <Film className="w-3 h-3" />
                  ) : (
                    <ImageIcon className="w-3 h-3" />
                  )}
                  {item.tag}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold text-[var(--ink)] mb-1.5 group-hover:text-[var(--brand-violet)] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxItem.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card max-w-3xl w-full p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <span className="text-xs font-semibold text-[var(--brand-violet)]">
                    {lightboxItem.tag}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--ink)]">
                    {lightboxItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close Gallery Lightbox"
                  className="p-2 rounded-xl bg-[var(--surface)] border border-[var(--border-light)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl overflow-hidden bg-black mb-4 max-h-[65vh] flex items-center justify-center">
                {lightboxItem.type === 'video' ? (
                  <video
                    src={lightboxItem.src}
                    controls
                    autoPlay
                    playsInline
                    className="w-full max-h-[65vh]"
                  />
                ) : (
                  <img
                    src={lightboxItem.src}
                    alt={lightboxItem.title}
                    className="w-full max-h-[65vh] object-contain"
                  />
                )}
              </div>

              <p className="text-sm text-[var(--ink-muted)]">{lightboxItem.desc}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
