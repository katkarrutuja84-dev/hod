import React, { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LeadershipSections } from './components/LeadershipSections';
import { AcademicEcosystem } from './components/AcademicEcosystem';
import { JourneyAndQuotes } from './components/JourneyAndQuotes';
import { GallerySection } from './components/GallerySection';
import { ContactAndFooter } from './components/ContactAndFooter';
import { ProfileEditorDrawer } from './components/ProfileEditorDrawer';
import { UtilityDock } from './components/UtilityDock';
import { DEFAULT_PROFILE_DATA } from './data/defaultPortfolio';
import { GalleryItem, ProfileData, SavedInquiry } from './types/portfolio';

const PROFILE_STORAGE_KEY = 'pratiksha_kolhe_portfolio_v2';
const INQUIRIES_STORAGE_KEY = 'pratiksha_kolhe_inquiries_v2';
const THEME_STORAGE_KEY = 'pratiksha_kolhe_theme_v2';

function loadSavedProfile(): ProfileData {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE_DATA;
    const parsed = JSON.parse(raw) as Partial<ProfileData>;
    return {
      ...DEFAULT_PROFILE_DATA,
      ...parsed,
      contact: {
        ...DEFAULT_PROFILE_DATA.contact,
        ...(parsed.contact ?? {}),
      },
      verifiedStats: Array.isArray(parsed.verifiedStats) ? parsed.verifiedStats : [],
      milestones:
        Array.isArray(parsed.milestones) && parsed.milestones.length > 0
          ? parsed.milestones
          : DEFAULT_PROFILE_DATA.milestones,
      gallery:
        Array.isArray(parsed.gallery) && parsed.gallery.length > 0
          ? parsed.gallery
          : DEFAULT_PROFILE_DATA.gallery,
    };
  } catch {
    return DEFAULT_PROFILE_DATA;
  }
}

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => loadSavedProfile());
  const [inquiries, setInquiries] = useState<SavedInquiry[]>(() => loadSavedInquiries());
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });
  const [editorOpen, setEditorOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access restrictions
    }
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore quota limitations
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage limitations
    }
  }, [inquiries]);

  const handleAddGalleryItem = (item: GalleryItem) => {
    setProfile((prev) => ({ ...prev, gallery: [item, ...prev.gallery] }));
  };

  const handleRemoveGalleryItem = (id: string) => {
    setProfile((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((item) => item.id !== id),
    }));
  };

  const handleResetProfile = () => {
    setProfile(DEFAULT_PROFILE_DATA);
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F3] text-[#0B152B] dark:bg-[#091224] dark:text-[#F4F1EA] transition-colors duration-200">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#C8A45E]"
        />

        <Navbar />

        <main>
          <HeroSection
            portraitUrl={profile.portraitUrl}
            institution={profile.contact.institution}
            onUpdatePortrait={(portraitUrl) =>
              setProfile((prev) => ({ ...prev, portraitUrl }))
            }
          />

          <LeadershipSections
            aboutBiography={profile.aboutBiography}
            academicBackgroundNote={profile.academicBackgroundNote}
            institution={profile.contact.institution}
            onOpenEditor={() => setEditorOpen(true)}
          />

          <AcademicEcosystem />

          <JourneyAndQuotes
            milestones={profile.milestones}
            verifiedStats={profile.verifiedStats}
            onOpenEditor={() => setEditorOpen(true)}
          />

          <GallerySection
            items={profile.gallery}
            onAddGalleryItem={handleAddGalleryItem}
            onRemoveGalleryItem={handleRemoveGalleryItem}
          />

          <ContactAndFooter
            contact={profile.contact}
            onOpenEditor={() => setEditorOpen(true)}
            onSubmitInquiry={(inq) => setInquiries((prev) => [inq, ...prev])}
            savedInquiriesCount={inquiries.length}
          />
        </main>

        <UtilityDock
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenEditor={() => setEditorOpen(true)}
        />

        <ProfileEditorDrawer
          open={editorOpen}
          onClose={() => setEditorOpen(false)}
          profile={profile}
          onUpdateProfile={setProfile}
          onResetProfile={handleResetProfile}
        />
      </div>
    </MotionConfig>
  );
}
