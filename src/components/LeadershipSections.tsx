import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Heart, Lightbulb, Sparkles } from 'lucide-react';
import {
  ABOUT_FACETS,
  LEADERSHIP_PILLARS,
  LEADERSHIP_PRIORITIES,
} from '../data/defaultPortfolio';

interface LeadershipSectionsProps {
  aboutBiography: string;
  academicBackgroundNote: string;
  institution: string;
  onOpenEditor: () => void;
}

const PILLAR_ICONS = {
  kindness: Heart,
  intelligence: Lightbulb,
  inspiration: Sparkles,
};

const PILLAR_SURFACES = {
  lavender:
    'border-[#C3B6DF]/65 dark:border-[#9F8EC9]/35 bg-[#F1EEF8]/72 dark:bg-[#162040]/75',
  royal:
    'border-[#2B5BE0]/25 dark:border-[#5B82F2]/30 bg-[#EEF2FC]/72 dark:bg-[#111E3D]/80',
  gold:
    'border-[#C8A45E]/45 dark:border-[#C8A45E]/35 bg-[#FAF4E6]/82 dark:bg-[#1A1F33]/80',
};

const PILLAR_ICON_TONES = {
  lavender: 'text-[#6A5796] dark:text-[#C3B6DF]',
  royal: 'text-[#2046B8] dark:text-[#7DA0F7]',
  gold: 'text-[#9A7530] dark:text-[#ECD9B0]',
};

export const LeadershipSections: React.FC<LeadershipSectionsProps> = ({
  aboutBiography,
  academicBackgroundNote,
  institution,
  onOpenEditor,
}) => {
  return (
    <>
      {/* SECTION 3: ABOUT PRATIKSHA KOLHE */}
      <section
        id="about"
        className="bg-[#FAF8F3] dark:bg-[#091224] text-[#0B152B] dark:text-[#F4F1EA] py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-5"
            >
              <p className="text-xs font-medium tracking-[0.16em] text-[#9A7530] dark:text-[#ECD9B0] mb-4">
                About Pratiksha Kolhe · Beyond the Designation
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15]">
                A Beautiful Mind. A Kind Heart. A Vision That Inspires.
              </h2>
              <div className="mt-7 h-px w-16 bg-[#C8A45E]" />
              <p className="mt-6 text-sm leading-[1.72] text-[#1C315C]/78 dark:text-[#E1DAF0]/75">
                Approachable, helpful, thoughtful, and deeply committed to every student
                and colleague in the Department of Computer Engineering.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-7 space-y-6"
            >
              <p className="text-[16px] sm:text-[17px] leading-[1.85] text-[#101C36] dark:text-[#F4F1EA]/92 first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-[0.9] first-letter:text-[#9A7530] dark:first-letter:text-[#ECD9B0]">
                {aboutBiography}
              </p>
              <p className="text-[15px] sm:text-[16px] leading-[1.8] text-[#1C315C]/84 dark:text-[#F4F1EA]/78">
                Whether guiding a hesitant student through a complex engineering concept or
                supporting colleagues through a new departmental initiative, she leads with
                grace, warmth, and steady clarity.
              </p>

              {/* Editorial facts ledger */}
              <div className="pt-4 border-t border-[#E5DCC8] dark:border-white/10">
                <dl className="divide-y divide-[#E5DCC8] dark:divide-white/10">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-3.5">
                    <dt className="text-xs font-medium tracking-wider text-[#9A7530] dark:text-[#ECD9B0]">
                      Designation
                    </dt>
                    <dd className="sm:col-span-2 text-sm">
                      Head of Department — Computer Engineering
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-3.5">
                    <dt className="text-xs font-medium tracking-wider text-[#9A7530] dark:text-[#ECD9B0]">
                      Institution
                    </dt>
                    <dd className="sm:col-span-2 text-sm">
                      {institution || (
                        <button
                          type="button"
                          onClick={onOpenEditor}
                          className="text-[#2046B8] dark:text-[#9F8EC9] underline underline-offset-4 hover:text-[#9A7530] dark:hover:text-[#ECD9B0] cursor-pointer"
                        >
                          Add verified institution name
                        </button>
                      )}
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-3.5">
                    <dt className="text-xs font-medium tracking-wider text-[#9A7530] dark:text-[#ECD9B0]">
                      Authenticity Note
                    </dt>
                    <dd className="sm:col-span-2 text-sm leading-relaxed text-[#1C315C]/75 dark:text-[#E1DAF0]/72">
                      {academicBackgroundNote}
                    </dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          </div>

          {/* 8 Storytelling Facets */}
          <div className="mt-16 pt-12 border-t border-[#E5DCC8] dark:border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
            {ABOUT_FACETS.map((facet, idx) => (
              <div key={facet.title} className="space-y-2">
                <p className="text-[11px] font-medium tabular-nums tracking-widest text-[#9A7530] dark:text-[#ECD9B0]">
                  0{idx + 1}
                </p>
                <h3 className="font-serif text-xl font-medium text-[#0B152B] dark:text-white">
                  {facet.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#1C315C]/76 dark:text-[#E1DAF0]/70">
                  {facet.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: A NEW CHAPTER — HEAD OF DEPARTMENT */}
      <section
        id="leadership"
        className="relative bg-[#0B152B] text-[#FAF8F3] py-24 lg:py-32 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#C8A45E]/55 to-transparent"
        />

        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end pb-14 border-b border-white/10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-8"
            >
              <p className="text-xs font-medium tracking-[0.16em] text-[#ECD9B0] mb-4">
                A New Chapter · Head of Department
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-medium leading-[1.12] text-white">
                A New Responsibility. A Greater Vision. Endless Possibilities.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="lg:col-span-4 flex flex-col items-start lg:items-end"
            >
              <div className="inline-flex items-center gap-2 text-xs tracking-wider text-[#C3B6DF]">
                <Compass className="h-4 w-4 text-[#ECD9B0]" />
                <span>Department of Computer Engineering</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-white/75 lg:text-right">
                Celebrating her appointment with dignity, optimism, and shared commitment
                to excellence.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 pt-14">
            {LEADERSHIP_PRIORITIES.map((priority, idx) => (
              <motion.article
                key={priority.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.04 }}
                className="group flex flex-col border-t border-white/14 pt-5 hover:border-[#C8A45E]/75 transition-colors duration-200"
              >
                <span className="font-sans text-xs font-medium tabular-nums tracking-widest text-[#ECD9B0]/85">
                  {priority.index}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-medium text-white group-hover:text-[#ECD9B0] transition-colors">
                  {priority.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-white/72">
                  {priority.description}
                </p>
              </motion.article>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="font-serif italic text-xl sm:text-2xl text-[#F1EEF8] max-w-[46ch]">
              “Some leaders manage departments. Extraordinary leaders create an environment
              where people discover their greatness.”
            </p>
            <a
              href="#journey"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#ECD9B0] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Academic Timeline</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 5: LEADERSHIP PHILOSOPHY */}
      <section className="bg-[#FDFCF9] dark:bg-[#0D1730] text-[#0B152B] dark:text-[#F4F1EA] py-24 lg:py-32">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#9A7530] dark:text-[#ECD9B0] mb-4">
              Leadership Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-medium leading-[1.15]">
              Leadership Is Not About Being Above Others. It Is About Helping Others Rise.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {LEADERSHIP_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.key];
              return (
                <motion.div
                  key={pillar.key}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`flex flex-col justify-between rounded-sm border p-8 lg:p-9 transition-transform duration-200 hover:-translate-y-1 ${PILLAR_SURFACES[pillar.tone]}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Icon
                        className={`h-6 w-6 stroke-[1.5] ${PILLAR_ICON_TONES[pillar.tone]}`}
                      />
                      <span className="text-xs tabular-nums text-[#1C315C]/55 dark:text-white/50">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-7 font-serif text-3xl font-medium text-[#0B152B] dark:text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium tracking-wide text-[#9A7530] dark:text-[#ECD9B0]">
                      {pillar.subtitle}
                    </p>
                    <p className="mt-5 text-[15px] leading-[1.75] text-[#1C315C]/85 dark:text-[#F4F1EA]/80">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
