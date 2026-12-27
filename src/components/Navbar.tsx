import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const DESKTOP_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Engineering', href: '#engineering' },
  { label: 'Teaching', href: '#teaching' },
  { label: 'Journey', href: '#journey' },
  { label: 'Gallery', href: '#gallery' },
];

const MOBILE_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Computer Engineering', href: '#engineering' },
  { label: 'Teaching', href: '#teaching' },
  { label: 'Gallery', href: '#gallery' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerTone = scrolled
    ? 'bg-[#FAF8F3]/95 dark:bg-[#0B152B]/95 backdrop-blur-md border-b border-[#E5DCC8]/85 dark:border-white/10 text-[#0B152B] dark:text-[#F4F1EA]'
    : 'bg-transparent border-b border-white/10 text-white';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${headerTone}`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#home"
            className="font-serif text-xl sm:text-2xl font-semibold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E] rounded-sm"
          >
            Pratiksha Kolhe
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {DESKTOP_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`group relative py-1 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E] rounded-sm ${
                  scrolled
                    ? 'text-[#1C315C]/80 hover:text-[#0B152B] dark:text-[#F4F1EA]/75 dark:hover:text-[#ECD9B0]'
                    : 'text-white/82 hover:text-[#ECD9B0]'
                }`}
              >
                {item.label}
                <span className="absolute left-0 right-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#C8A45E] transition-transform duration-200 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className={`hidden sm:inline-flex items-center justify-center rounded-sm px-5 py-2 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E] ${
                scrolled
                  ? 'bg-[#0B152B] text-[#FAF8F3] hover:bg-[#132242] dark:bg-[#C8A45E] dark:text-[#0B152B] dark:hover:bg-[#DFC084]'
                  : 'bg-[#C8A45E] text-[#0B152B] hover:bg-[#DFC084]'
              }`}
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-sm border border-current/20 hover:border-[#C8A45E] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[72px] z-30 lg:hidden bg-[#0B152B] text-[#FAF8F3] border-b border-[#C8A45E]/30 shadow-2xl"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col px-6 py-5">
              {MOBILE_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/10 py-3.5 text-base font-medium text-white/90 hover:text-[#ECD9B0] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-5 inline-flex h-11 items-center justify-center rounded-sm bg-[#C8A45E] text-[#0B152B] text-sm font-semibold tracking-wide hover:bg-[#DFC084] transition-colors"
              >
                Contact
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
