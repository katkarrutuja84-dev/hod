import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Code2,
  Compass,
  Cpu,
  FlaskConical,
  ShieldCheck,
} from 'lucide-react';
import {
  EDITORIAL_IMAGES,
  ENGINEERING_DOMAINS,
  MENTORSHIP_THEMES,
  TEACHING_PILLARS,
} from '../data/defaultPortfolio';
import { ResilientImage } from './ResilientImage';

const DOMAIN_ICONS = {
  Code2,
  BrainCircuit,
  BarChart3,
  ShieldCheck,
  Cloud,
  Cpu,
  Compass,
  FlaskConical,
};

export const AcademicEcosystem: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(ENGINEERING_DOMAINS[0].id);
  const selected =
    ENGINEERING_DOMAINS.find((d) => d.id === selectedId) ?? ENGINEERING_DOMAINS[0];

  return (
    <>
      {/* SECTION 6: COMPUTER ENGINEERING — THE WORLD OF INNOVATION */}
      <section
        id="engineering"
        className="bg-[#FAF8F3] dark:bg-[#091224] text-[#0B152B] dark:text-[#F4F1EA] py-24 lg:py-32 border-t border-[#E5DCC8]/70 dark:border-white/8"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center mb-16">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.16em] text-[#2046B8] dark:text-[#7DA0F7] mb-4">
                Computer Engineering · The World of Innovation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15]">
                Shaping Minds for Tomorrow’s Computing Ecosystem
              </h2>
              <p className="mt-5 text-[15px] sm:text-[16px] leading-[1.78] text-[#1C315C]/82 dark:text-[#F4F1EA]/78 max-w-[58ch]">
                Select any pillar below to explore the academic focus areas nurtured within
                the Department of Computer Engineering—representing collective department
                interests, not unverified individual specializations.
              </p>
            </div>

            <div className="lg:col-span-5">
              <figure className="overflow-hidden rounded-sm border border-[#E5DCC8] dark:border-white/10 bg-[#F1ECE0] dark:bg-[#132242]">
                <ResilientImage
                  src={EDITORIAL_IMAGES.computingPrism}
                  alt="Midnight navy optical glass prisms and champagne brass lattice representing computing innovation"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-xs font-serif italic text-[#1C315C]/75 dark:text-[#E1DAF0]/72">
                  Fig. 01 — Precision, structure, and creativity in modern computation.
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Interactive Technology Domain Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ENGINEERING_DOMAINS.map((domain) => {
              const Icon = DOMAIN_ICONS[domain.icon];
              const isActive = selectedId === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setSelectedId(domain.id)}
                  className={`group flex flex-col items-start text-left rounded-sm border p-6 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B5BE0] ${
                    isActive
                      ? 'border-[#2B5BE0]/65 dark:border-[#C8A45E]/70 bg-[#0B152B] text-white shadow-lg dark:bg-[#132242]'
                      : 'border-[#E5DCC8] dark:border-white/10 bg-white dark:bg-[#0E1930] text-[#0B152B] dark:text-[#F4F1EA] hover:border-[#C8A45E] dark:hover:border-[#C8A45E]/55'
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 stroke-[1.6] transition-colors ${
                      isActive
                        ? 'text-[#ECD9B0]'
                        : 'text-[#2046B8] dark:text-[#7DA0F7] group-hover:text-[#9A7530] dark:group-hover:text-[#ECD9B0]'
                    }`}
                  />
                  <h3 className="mt-5 font-serif text-xl font-medium leading-snug">
                    {domain.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-[1.65] ${
                      isActive
                        ? 'text-white/80'
                        : 'text-[#1C315C]/75 dark:text-[#E1DAF0]/70'
                    }`}
                  >
                    {domain.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active domain spotlight */}
          <div className="mt-6 rounded-sm border border-[#E5DCC8] dark:border-white/10 bg-white/80 dark:bg-[#0E1930] px-6 py-5 sm:px-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <p className="text-[11px] font-medium tracking-[0.14em] text-[#2046B8] dark:text-[#7DA0F7]">
                    Department Focus Area
                  </p>
                  <p className="mt-1 font-serif text-2xl font-medium text-[#0B152B] dark:text-white">
                    {selected.title}
                  </p>
                </div>
                <p className="text-sm text-[#1C315C]/80 dark:text-[#E1DAF0]/78 sm:max-w-md sm:text-right leading-relaxed">
                  {selected.focus}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 7: TEACHING PHILOSOPHY */}
      <section
        id="teaching"
        className="bg-[#F1EEF8]/65 dark:bg-[#0D162C] text-[#0B152B] dark:text-[#F4F1EA] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5 flex flex-col"
            >
              <figure className="flex-1 flex flex-col overflow-hidden rounded-sm border border-[#D7CEE8] dark:border-white/10 bg-white dark:bg-[#132242]">
                <ResilientImage
                  src={EDITORIAL_IMAGES.teachingStillLife}
                  alt="Warm sunlit study desk with navy engineering notebook, fountain pen, and lavender iris"
                  className="aspect-[4/3] lg:aspect-auto lg:flex-1 w-full object-cover"
                />
                <figcaption className="px-5 py-4 text-xs font-serif italic text-[#1C315C]/75 dark:text-[#E1DAF0]/75 border-t border-[#E5DCC8]/60 dark:border-white/10">
                  Fig. 02 — Patience, preparation, and quiet dedication in teaching.
                </figcaption>
              </figure>
            </motion.div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium tracking-[0.16em] text-[#6A5796] dark:text-[#C3B6DF] mb-4">
                Teaching Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.16]">
                Every Student Deserves a Teacher Who Believes in Their Potential.
              </h2>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {TEACHING_PILLARS.map((item, idx) => (
                  <div
                    key={item.title}
                    className="border-t border-[#C3B6DF]/70 dark:border-white/12 pt-4"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs tabular-nums text-[#9A7530] dark:text-[#ECD9B0]">
                        0{idx + 1}
                      </span>
                      <h3 className="font-serif text-xl font-medium text-[#0B152B] dark:text-white">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-[1.68] text-[#1C315C]/80 dark:text-[#E1DAF0]/72">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: STUDENT CONNECTION & MENTORSHIP */}
      <section className="relative bg-[#FAF8F3] dark:bg-[#091224] text-[#0B152B] dark:text-[#F4F1EA] py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-medium tracking-[0.16em] text-[#9A7530] dark:text-[#ECD9B0] mb-4">
              Student Connection &amp; Mentorship
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15]">
              Because Every Great Future Begins With Someone Who Believes in You.
            </h2>
          </div>

          <div className="overflow-hidden rounded-sm border border-[#E5DCC8] dark:border-white/10 mb-14">
            <div className="relative aspect-[16/7] min-h-[240px] w-full">
              <ResilientImage
                src={EDITORIAL_IMAGES.campusCourtyard}
                alt="Golden hour university campus courtyard with limestone arches reflecting in calm water"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B152B]/82 via-[#0B152B]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 text-white">
                <p className="font-serif italic text-xl sm:text-2xl lg:text-[28px] max-w-[46ch] leading-snug">
                  Approachability begins the conversation; steady belief builds lifelong confidence.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
            {MENTORSHIP_THEMES.map((theme, idx) => (
              <div
                key={theme.title}
                className={`border-t border-[#E5DCC8] dark:border-white/12 pt-5 ${
                  idx === MENTORSHIP_THEMES.length - 1
                    ? 'sm:col-span-2 lg:col-span-3 lg:max-w-md'
                    : ''
                }`}
              >
                <h3 className="font-serif text-2xl font-medium text-[#0B152B] dark:text-white">
                  {theme.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.72] text-[#1C315C]/80 dark:text-[#E1DAF0]/74">
                  {theme.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
