import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, PenLine, Quote } from 'lucide-react';
import { INSPIRATIONAL_QUOTES } from '../data/defaultPortfolio';
import { JourneyMilestone, MilestoneCategory, VerifiedStat } from '../types/portfolio';

interface JourneyAndQuotesProps {
  milestones: JourneyMilestone[];
  verifiedStats: VerifiedStat[];
  onOpenEditor: () => void;
}

const FILTER_OPTIONS: Array<'All' | MilestoneCategory> = [
  'All',
  'Leadership',
  'Education',
  'Experience',
  'Teaching',
  'Academic Contributions',
  'Departmental Initiatives',
  'Awards & Recognitions',
];

const AnimatedCounter: React.FC<{ value: number; suffix: string }> = ({
  value,
  suffix,
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span className="font-serif text-4xl sm:text-5xl font-medium tabular-nums text-[#0B152B] dark:text-[#ECD9B0]">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

export const JourneyAndQuotes: React.FC<JourneyAndQuotesProps> = ({
  milestones,
  verifiedStats,
  onOpenEditor,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | MilestoneCategory>('All');
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? milestones
      : milestones.filter((m) => m.category === activeCategory);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentQuote = INSPIRATIONAL_QUOTES[quoteIdx];

  return (
    <>
      {/* SECTION 8: ACADEMIC JOURNEY & ACHIEVEMENTS */}
      <section
        id="journey"
        className="bg-[#FDFCF9] dark:bg-[#0D1730] text-[#0B152B] dark:text-[#F4F1EA] py-24 lg:py-32 border-t border-[#E5DCC8]/70 dark:border-white/8"
      >
        <div className="mx-auto max-w-[1140px] px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E5DCC8] dark:border-white/10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.16em] text-[#9A7530] dark:text-[#ECD9B0] mb-4">
                Academic Journey &amp; Achievements
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15]">
                A Living Chronicle of Learning, Service &amp; Leadership
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenEditor}
              className="inline-flex h-11 items-center gap-2 rounded-sm border border-[#C8A45E]/70 px-5 text-xs font-semibold tracking-wide text-[#0B152B] dark:text-[#ECD9B0] hover:bg-[#C8A45E] hover:text-[#0B152B] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
            >
              <PenLine className="h-3.5 w-3.5" />
              Edit Milestones &amp; Stats
            </button>
          </div>

          {/* Animated Statistics — shown strictly when verified data exists */}
          {verifiedStats.length > 0 && (
            <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6 border-b border-[#E5DCC8] dark:border-white/10 pb-10">
              {verifiedStats.map((stat) => (
                <div key={stat.id} className="space-y-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <p className="text-xs tracking-wide text-[#1C315C]/75 dark:text-[#E1DAF0]/70">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Category filter tabs */}
          <div
            role="tablist"
            aria-label="Filter academic timeline"
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeCategory === option;
              return (
                <button
                  key={option}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(option)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E] ${
                    selected
                      ? 'bg-[#0B152B] text-[#FAF8F3] dark:bg-[#C8A45E] dark:text-[#0B152B]'
                      : 'bg-[#F1ECE0]/75 text-[#1C315C]/80 hover:text-[#0B152B] dark:bg-white/6 dark:text-[#E1DAF0]/75 dark:hover:text-white'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Timeline rows */}
          <div className="mt-12 divide-y divide-[#E5DCC8] dark:divide-white/10">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-sm text-[#1C315C]/70 dark:text-[#E1DAF0]/65">
                No milestones added in this category yet. Select “Edit Milestones &amp; Stats” to add verified entries.
              </div>
            ) : (
              filtered.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.04 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-8 items-start"
                >
                  <div className="md:col-span-3 flex flex-col gap-1">
                    <span className="text-sm font-medium tabular-nums text-[#9A7530] dark:text-[#ECD9B0]">
                      {item.period}
                    </span>
                    <span className="text-xs text-[#1C315C]/65 dark:text-[#E1DAF0]/60">
                      {item.category}
                    </span>
                  </div>

                  <div className="md:col-span-9">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3 className="font-serif text-2xl sm:text-[26px] font-medium text-[#0B152B] dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      {item.isCurrent && (
                        <span className="text-xs font-medium tracking-wide text-[#2046B8] dark:text-[#7DA0F7]">
                          · Active Chapter
                        </span>
                      )}
                    </div>
                    {item.subtitle && (
                      <p className="mt-1 text-sm font-medium text-[#1C315C]/75 dark:text-[#ECD9B0]/85">
                        {item.subtitle}
                      </p>
                    )}
                    <p className="mt-3 text-[15px] leading-[1.75] text-[#1C315C]/82 dark:text-[#F4F1EA]/76 max-w-[66ch]">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              ))
            )}
          </div>
        </div>
      </section>

      {/* SECTION 11: CINEMATIC ROTATING INSPIRATIONAL QUOTES */}
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="relative bg-[#0B152B] text-white py-24 lg:py-32 overflow-hidden"
        aria-label="Inspirational quotes"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,164,94,0.12),transparent_65%)]"
        />

        <div className="relative z-10 mx-auto max-w-[920px] px-6 lg:px-10 text-center">
          <Quote className="mx-auto h-8 w-8 text-[#C8A45E]/80 stroke-[1.25] mb-8" />

          <div className="min-h-[168px] sm:min-h-[150px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={quoteIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-5"
              >
                <p className="font-serif italic text-2xl sm:text-4xl lg:text-[42px] leading-[1.28] text-[#FAF8F3]">
                  “{currentQuote.text}”
                </p>
                <footer className="text-xs tracking-[0.16em] text-[#ECD9B0]">
                  {currentQuote.theme} · Pratiksha Kolhe
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6">
            <button
              type="button"
              onClick={() =>
                setQuoteIdx(
                  (prev) => (prev - 1 + INSPIRATIONAL_QUOTES.length) % INSPIRATIONAL_QUOTES.length
                )
              }
              aria-label="Previous quote"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-white/80 hover:border-[#C8A45E] hover:text-[#ECD9B0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2.5">
              {INSPIRATIONAL_QUOTES.map((q, i) => (
                <button
                  key={q.theme}
                  type="button"
                  onClick={() => setQuoteIdx(i)}
                  aria-label={`Show quote ${i + 1}: ${q.theme}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === quoteIdx
                      ? 'w-8 bg-[#C8A45E]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => setQuoteIdx((prev) => (prev + 1) % INSPIRATIONAL_QUOTES.length)}
              aria-label="Next quote"
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 text-white/80 hover:border-[#C8A45E] hover:text-[#ECD9B0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
