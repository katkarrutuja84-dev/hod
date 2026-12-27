import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ImagePlus, Trash2, X } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../types/portfolio';
import { processUploadedImage } from '../utils/imageHelpers';
import { ResilientImage } from './ResilientImage';

interface GallerySectionProps {
  items: GalleryItem[];
  onAddGalleryItem: (item: GalleryItem) => void;
  onRemoveGalleryItem: (id: string) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Portraits',
  'Department',
  'Events',
  'Mentorship',
  'Workshops',
  'Atmosphere',
];

export const GallerySection: React.FC<GallerySectionProps> = ({
  items,
  onAddGalleryItem,
  onRemoveGalleryItem,
}) => {
  const [filter, setFilter] = useState<GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const visibleItems =
    filter === 'All' ? items : items.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx, visibleItems.length]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await processUploadedImage(file, 1200, 0.84);
      const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ');
      const targetCategory: Exclude<GalleryCategory, 'All'> =
        filter === 'All' ? 'Department' : filter;
      onAddGalleryItem({
        id: `user-${Date.now()}`,
        src: dataUrl,
        title: cleanName || 'Department Moment',
        caption: 'Authentic photograph added to the gallery.',
        category: targetCategory,
        aspect: 'landscape',
        isUserUpload: true,
      });
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to add photograph.');
    } finally {
      e.target.value = '';
    }
  };

  const activePhoto = lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  return (
    <section
      id="gallery"
      className="bg-[#FAF8F3] dark:bg-[#091224] text-[#0B152B] dark:text-[#F4F1EA] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5DCC8] dark:border-white/10">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-[#9A7530] dark:text-[#ECD9B0] mb-4">
              Gallery · Moments That Matter
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15]">
              Scenes of Learning, Grace &amp; Community
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#0B152B] dark:bg-[#C8A45E] px-5 text-xs font-semibold tracking-wide text-[#FAF8F3] dark:text-[#0B152B] hover:bg-[#132242] dark:hover:bg-[#DFC084] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
            >
              <ImagePlus className="h-4 w-4" />
              Add Authentic Photo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleUpload}
              className="hidden"
              aria-label="Upload authentic photograph to gallery"
            />
            {uploadError && (
              <p className="text-xs text-rose-600 dark:text-rose-300" role="alert">
                {uploadError}
              </p>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter gallery"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const active = filter === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  setFilter(category);
                  setLightboxIdx(null);
                }}
                className={`rounded-sm px-3.5 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E] ${
                  active
                    ? 'bg-[#0B152B] text-[#FAF8F3] dark:bg-[#C8A45E] dark:text-[#0B152B]'
                    : 'bg-[#F1ECE0]/75 text-[#1C315C]/80 hover:text-[#0B152B] dark:bg-white/6 dark:text-[#E1DAF0]/75 dark:hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Bento Gallery Grid */}
        {visibleItems.length === 0 ? (
          <div className="mt-10 rounded-sm border border-[#E5DCC8] dark:border-white/10 bg-white/60 dark:bg-[#0E1930] px-6 py-16 text-center">
            <p className="font-serif text-2xl text-[#0B152B] dark:text-white">
              No photographs in “{filter}” yet
            </p>
            <p className="mt-2 text-sm text-[#1C315C]/70 dark:text-[#E1DAF0]/65">
              Use “Add Authentic Photo” above to upload real portraits, events, or workshop memories into this category.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-6">
            {visibleItems.map((item, idx) => {
              const isWide = item.aspect === 'wide' || (idx === 0 && visibleItems.length >= 3);
              const colSpan = isWide ? 'md:col-span-7' : 'md:col-span-5';
              return (
                <motion.figure
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45 }}
                  className={`group relative overflow-hidden rounded-sm border border-[#E5DCC8] dark:border-white/10 bg-[#F1ECE0] dark:bg-[#132242] ${colSpan}`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIdx(idx)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <ResilientImage
                        src={item.src}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#070E1D]/80 via-[#070E1D]/15 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                      <p className="text-[11px] tracking-[0.14em] text-[#ECD9B0]">
                        {item.category}
                        {item.isUserUpload ? ' · Uploaded Photo' : ' · Curated Atmosphere'}
                      </p>
                      <p className="mt-1 font-serif text-xl sm:text-2xl font-medium">
                        {item.title}
                      </p>
                    </figcaption>
                  </button>

                  {item.isUserUpload && (
                    <button
                      type="button"
                      onClick={() => onRemoveGalleryItem(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#0B152B]/85 text-white/85 hover:bg-rose-600 hover:text-white transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </motion.figure>
              );
            })}
          </div>
        )}

        <p className="mt-6 text-xs text-[#1C315C]/65 dark:text-[#E1DAF0]/60">
          Curated architectural scenes provide visual atmosphere until authentic department portraits, student interactions, and event photographs are uploaded.
        </p>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070E1D]/95 p-4 sm:p-8 backdrop-blur-sm"
            onClick={() => setLightboxIdx(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/20 text-white hover:border-[#C8A45E] hover:text-[#ECD9B0] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {visibleItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx(
                      (lightboxIdx - 1 + visibleItems.length) % visibleItems.length
                    );
                  }}
                  aria-label="Previous image"
                  className="hidden sm:inline-flex absolute left-6 h-12 w-12 items-center justify-center rounded-sm border border-white/20 text-white hover:border-[#C8A45E] hover:text-[#ECD9B0] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % visibleItems.length);
                  }}
                  aria-label="Next image"
                  className="hidden sm:inline-flex absolute right-6 h-12 w-12 items-center justify-center rounded-sm border border-white/20 text-white hover:border-[#C8A45E] hover:text-[#ECD9B0] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}

            <div
              className="max-w-4xl w-full flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[72vh] w-auto rounded-sm object-contain border border-white/10 shadow-2xl"
              />
              <div className="mt-5 text-center max-w-2xl text-white">
                <p className="text-xs tracking-[0.14em] text-[#ECD9B0]">
                  {activePhoto.category} · {lightboxIdx + 1} / {visibleItems.length}
                </p>
                <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium">
                  {activePhoto.title}
                </h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  {activePhoto.caption}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
