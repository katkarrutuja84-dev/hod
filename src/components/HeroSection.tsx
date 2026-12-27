import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Camera, Check } from 'lucide-react';
import { EDITORIAL_IMAGES } from '../data/defaultPortfolio';
import { processUploadedImage } from '../utils/imageHelpers';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  portraitUrl: string | null;
  institution: string;
  onUpdatePortrait: (dataUrl: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  portraitUrl,
  institution,
  onUpdatePortrait,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadState, setUploadState] = useState<'idle' | 'saved' | 'error'>('idle');
  const [uploadError, setUploadError] = useState('');

  const handlePortraitSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await processUploadedImage(file, 1000, 0.86);
      onUpdatePortrait(dataUrl);
      setUploadState('saved');
      window.setTimeout(() => setUploadState('idle'), 2400);
    } catch (err) {
      setUploadState('error');
      setUploadError(err instanceof Error ? err.message : 'Unable to upload portrait.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#070E1D] text-white"
    >
      {/* Architectural backdrop with measured contrast scrim */}
      <div className="absolute inset-0 pointer-events-none">
        <ResilientImage
          src={EDITORIAL_IMAGES.heroBackdrop}
          alt="Modern university atrium illuminated in midnight navy and champagne gold"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#070E1D]/92 via-[#0B152B]/84 to-[#132242]/74" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070E1D] via-transparent to-[#070E1D]/55" />
      </div>

      {/* Subtle architectural linework evoking computer engineering precision */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full pointer-events-none opacity-[0.14]"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
      >
        <defs>
          <linearGradient id="heroConstellation" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ECD9B0" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#C3B6DF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#5B82F2" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g stroke="url(#heroConstellation)" strokeWidth="0.75" fill="none">
          <path d="M 960 0 L 1440 420" />
          <path d="M 1080 0 L 1440 315" />
          <path d="M 0 720 L 560 900" />
          <circle cx="1140" cy="430" r="250" strokeDasharray="3 8" />
          <circle cx="1140" cy="430" r="335" strokeOpacity="0.4" />
        </g>
      </svg>

      {/* Main split composition */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] flex-1 px-6 lg:px-10 pt-32 pb-16 lg:pt-36 lg:pb-20 flex items-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-[13px] font-medium tracking-[0.16em] text-[#ECD9B0] mb-5"
            >
              Head of Department · Computer Engineering
              {institution ? ` · ${institution}` : ''}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-medium text-white tracking-[-0.015em] leading-[1.06]"
              style={{ fontSize: 'clamp(2.75rem, 5.2vw, 4.75rem)' }}
            >
              Pratiksha Kolhe
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 font-serif italic text-xl sm:text-2xl lg:text-[27px] leading-[1.35] text-[#F1EEF8] max-w-[35ch]"
            >
              “Leading with knowledge. Inspiring with kindness. Creating tomorrow’s innovators.”
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 h-px w-20 origin-left bg-[#C8A45E]/75"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[15px] sm:text-base leading-[1.72] text-white/80 max-w-[54ch]"
            >
              Behind every successful department is a leader who believes in people,
              inspires confidence, encourages curiosity, and transforms challenges into
              opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="#journey"
                className="inline-flex h-12 items-center gap-2.5 rounded-sm bg-[#C8A45E] px-7 text-[13px] font-semibold tracking-wide text-[#0B152B] hover:bg-[#DFC084] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Discover My Journey
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href="#leadership"
                className="inline-flex h-12 items-center gap-2 rounded-sm border border-white/25 px-6 text-[13px] font-medium tracking-wide text-white hover:border-[#ECD9B0] hover:text-[#ECD9B0] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
              >
                My Leadership Vision
              </a>

              <a
                href="#engineering"
                className="group inline-flex items-center gap-1.5 py-2 text-[13px] font-medium text-[#E1DAF0] hover:text-[#ECD9B0] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
              >
                <span>Explore Computer Engineering</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right column: Cinematic Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="relative w-full max-w-[390px]">
              <div
                aria-hidden="true"
                className="absolute -inset-3 translate-x-2 translate-y-2 rounded-sm border border-[#C8A45E]/35 pointer-events-none"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[#C8A45E]/45 bg-gradient-to-b from-[#132242] via-[#0B152B] to-[#070E1D] shadow-2xl">
                {portraitUrl ? (
                  <>
                    <img
                      src={portraitUrl}
                      alt="Official portrait of Pratiksha Kolhe, Head of Department of Computer Engineering"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070E1D]/88 via-[#070E1D]/35 to-transparent" />
                  </>
                ) : (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-10 text-center">
                    <div
                      aria-hidden="true"
                      className="absolute inset-5 rounded-sm border border-[#C8A45E]/22 pointer-events-none"
                    />
                    <svg
                      aria-hidden="true"
                      className="absolute h-56 w-56 opacity-22"
                      viewBox="0 0 220 220"
                      fill="none"
                    >
                      <circle cx="110" cy="110" r="96" stroke="#ECD9B0" strokeWidth="0.7" />
                      <circle cx="110" cy="110" r="76" stroke="#C3B6DF" strokeWidth="0.6" strokeDasharray="3 6" />
                      <path d="M110 4 V216 M4 110 H216" stroke="#ECD9B0" strokeWidth="0.4" strokeOpacity="0.4" />
                    </svg>

                    <div className="relative z-10 flex flex-col items-center">
                      <span className="font-serif text-7xl font-medium tracking-[0.06em] text-[#ECD9B0]">
                        PK
                      </span>
                      <div className="my-5 h-px w-12 bg-[#C8A45E]/65" />
                      <p className="font-serif text-lg tracking-wide text-white/95">
                        Official Portrait Frame
                      </p>
                      <p className="mt-2 max-w-[26ch] text-xs leading-relaxed text-[#E1DAF0]/75">
                        Reserved exclusively for the authentic photograph of HOD Pratiksha Kolhe.
                      </p>
                    </div>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 py-4 text-left">
                  <div>
                    <p className="font-serif text-base font-medium text-white">
                      Pratiksha Kolhe
                    </p>
                    <p className="text-[11px] tracking-wide text-[#ECD9B0]/90">
                      Educator · Mentor · Leader
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#C8A45E]/55 bg-[#0B152B]/85 backdrop-blur-sm px-3 text-[11px] font-medium text-[#ECD9B0] hover:bg-[#C8A45E] hover:text-[#0B152B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    {uploadState === 'saved' ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        Saved
                      </>
                    ) : (
                      <>
                        <Camera className="h-3.5 w-3.5" />
                        {portraitUrl ? 'Replace Photo' : 'Add Portrait'}
                      </>
                    )}
                  </button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePortraitSelect}
                  className="hidden"
                  aria-label="Upload official portrait photograph"
                />
              </div>

              {uploadError && (
                <p className="mt-2.5 text-xs text-rose-300" role="alert">
                  {uploadError}
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom editorial identity ribbon */}
      <div className="relative z-10 border-t border-white/10 bg-[#070E1D]/65 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-4 lg:px-10 text-xs tracking-wide text-[#E1DAF0]/80">
          <span>Educator · Mentor · Technology Enthusiast · Inspiring Leader</span>
          <span className="font-serif italic text-sm text-[#ECD9B0]">
            “The beauty of leadership lies in the ability to inspire others.”
          </span>
        </div>
      </div>
    </section>
  );
};
