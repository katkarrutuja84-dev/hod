import { useEffect, useState } from 'react';
import { Trash2, CheckCircle2 } from 'lucide-react';

const KNOWN_KEYS = [
  'pratiksha_kolhe_portfolio_v1',
  'pratiksha_kolhe_inquiries_v1',
  'pratiksha_kolhe_theme_v1',
];

function clearAllStoredProfiles() {
  try {
    KNOWN_KEYS.forEach((key) => window.localStorage.removeItem(key));
    window.localStorage.clear();
  } catch {
    // Ignore storage access errors in restricted iframes
  }
}

export default function App() {
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    clearAllStoredProfiles();
    setCleared(true);
  }, []);

  const handleClearAgain = () => {
    clearAllStoredProfiles();
    setCleared(true);
  };

  return (
    <main className="min-h-screen w-full bg-[#FAF8F3] text-[#0B152B] flex items-center justify-center px-6 py-16">
      <section className="w-full max-w-lg border border-[#E5DCC8] bg-white px-8 py-12 sm:px-12 text-center rounded-sm">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-sm border border-[#E5DCC8] bg-[#FAF8F3] text-[#1C315C]">
          {cleared ? (
            <CheckCircle2 className="h-5 w-5 text-[#9A7530]" />
          ) : (
            <Trash2 className="h-5 w-5" />
          )}
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#0B152B]">
          All Profiles Deleted
        </h1>

        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#1C315C]/75">
          Every profile, photograph, milestone, contact entry, and saved inquiry has
          been removed from this application and cleared from browser storage.
        </p>

        <div className="mt-8 pt-6 border-t border-[#E5DCC8]/80 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleClearAgain}
            className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#0B152B] px-5 text-xs font-semibold tracking-wide text-[#FAF8F3] hover:bg-[#132242] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Browser Storage
          </button>
        </div>
      </section>
    </main>
  );
}
