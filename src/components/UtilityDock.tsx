import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Moon, SlidersHorizontal, Sun } from 'lucide-react';

interface UtilityDockProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenEditor: () => void;
}

export const UtilityDock: React.FC<UtilityDockProps> = ({
  isDark,
  onToggleTheme,
  onOpenEditor,
}) => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-sm border border-[#C8A45E]/40 bg-[#0B152B]/92 p-1.5 text-[#ECD9B0] shadow-xl backdrop-blur-md">
      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        title={isDark ? 'Light ivory theme' : 'Midnight navy theme'}
        className="inline-flex h-9 w-9 items-center justify-center rounded-sm hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>

      <button
        type="button"
        onClick={onOpenEditor}
        aria-label="Personalize profile details"
        title="Personalize profile & portrait"
        className="inline-flex h-9 w-9 items-center justify-center rounded-sm hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
      >
        <SlidersHorizontal className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.18 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            title="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[#C8A45E] text-[#0B152B] hover:bg-[#DFC084] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
