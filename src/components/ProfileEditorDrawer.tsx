import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import {
  JourneyMilestone,
  MilestoneCategory,
  ProfileData,
  VerifiedStat,
} from '../types/portfolio';
import { processUploadedImage } from '../utils/imageHelpers';

interface ProfileEditorDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: ProfileData;
  onUpdateProfile: (next: ProfileData) => void;
  onResetProfile: () => void;
}

const MILESTONE_CATEGORIES: MilestoneCategory[] = [
  'Education',
  'Experience',
  'Teaching',
  'Leadership',
  'Academic Contributions',
  'Departmental Initiatives',
  'Awards & Recognitions',
];

export const ProfileEditorDrawer: React.FC<ProfileEditorDrawerProps> = ({
  open,
  onClose,
  profile,
  onUpdateProfile,
  onResetProfile,
}) => {
  const portraitInputRef = useRef<HTMLInputElement>(null);
  const [uploadErr, setUploadErr] = useState('');

  // Milestone form
  const [newPeriod, setNewPeriod] = useState('');
  const [newCategory, setNewCategory] = useState<MilestoneCategory>('Education');
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  // Verified stat form
  const [statLabel, setStatLabel] = useState('');
  const [statValue, setStatValue] = useState('');
  const [statSuffix, setStatSuffix] = useState('+');

  const handlePortraitChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadErr('');
    try {
      const dataUrl = await processUploadedImage(file, 1000, 0.86);
      onUpdateProfile({ ...profile, portraitUrl: dataUrl });
    } catch (err) {
      setUploadErr(err instanceof Error ? err.message : 'Could not load image.');
    } finally {
      e.target.value = '';
    }
  };

  const handleAddMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const item: JourneyMilestone = {
      id: `ms-${Date.now()}`,
      period: newPeriod.trim() || 'Verified Entry',
      category: newCategory,
      title: newTitle.trim(),
      subtitle: newSubtitle.trim(),
      description: newDesc.trim(),
    };
    onUpdateProfile({ ...profile, milestones: [item, ...profile.milestones] });
    setNewPeriod('');
    setNewTitle('');
    setNewSubtitle('');
    setNewDesc('');
  };

  const handleAddStat = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(statValue);
    if (!statLabel.trim() || !Number.isFinite(num) || num <= 0) return;
    const next: VerifiedStat = {
      id: `stat-${Date.now()}`,
      label: statLabel.trim(),
      value: num,
      suffix: statSuffix.trim(),
    };
    onUpdateProfile({
      ...profile,
      verifiedStats: [...profile.verifiedStats, next],
    });
    setStatLabel('');
    setStatValue('');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#070E1D]/65 backdrop-blur-sm"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Personalize profile details"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col bg-[#FAF8F3] dark:bg-[#0B152B] text-[#0B152B] dark:text-[#F4F1EA] border-l border-[#E5DCC8] dark:border-white/10 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E5DCC8] dark:border-white/10 px-6 py-5">
              <div>
                <h2 className="font-serif text-2xl font-medium">Personalize Profile</h2>
                <p className="text-xs text-[#1C315C]/65 dark:text-[#E1DAF0]/65">
                  All changes persist locally in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close personalization panel"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E5DCC8] dark:border-white/15 hover:border-[#C8A45E] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
              {/* Official Portrait */}
              <section className="space-y-3">
                <h3 className="text-xs font-semibold tracking-wider text-[#9A7530] dark:text-[#ECD9B0]">
                  Official Portrait
                </h3>
                <div className="flex items-center gap-4">
                  <div className="h-20 w-16 overflow-hidden rounded-sm border border-[#C8A45E]/50 bg-[#0B152B] flex items-center justify-center shrink-0">
                    {profile.portraitUrl ? (
                      <img
                        src={profile.portraitUrl}
                        alt="Portrait preview"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <span className="font-serif text-xl text-[#ECD9B0]">PK</span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => portraitInputRef.current?.click()}
                      className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#0B152B] dark:bg-[#C8A45E] px-4 text-xs font-medium text-white dark:text-[#0B152B] cursor-pointer"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      {profile.portraitUrl ? 'Replace Photo' : 'Upload Photo'}
                    </button>
                    {profile.portraitUrl && (
                      <button
                        type="button"
                        onClick={() => onUpdateProfile({ ...profile, portraitUrl: null })}
                        className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-[#D8CEB8] dark:border-white/15 px-3 text-xs hover:text-rose-600 cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
                <input
                  ref={portraitInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePortraitChange}
                  className="hidden"
                />
                {uploadErr && <p className="text-xs text-rose-500">{uploadErr}</p>}
              </section>

              {/* Contact Details */}
              <section className="space-y-4 border-t border-[#E5DCC8] dark:border-white/10 pt-6">
                <h3 className="text-xs font-semibold tracking-wider text-[#9A7530] dark:text-[#ECD9B0]">
                  Institution &amp; Verified Contact Details
                </h3>
                {[
                  { key: 'institution', label: 'Institution Name', placeholder: 'Official college or university name' },
                  { key: 'email', label: 'Official Email', placeholder: 'name@institution.edu' },
                  { key: 'phone', label: 'Contact Number', placeholder: '+91 ...' },
                  { key: 'linkedin', label: 'LinkedIn Profile URL', placeholder: 'https://linkedin.com/in/...' },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-xs font-medium text-[#1C315C] dark:text-[#E1DAF0]/80 mb-1.5">
                      {field.label}
                    </label>
                    <input
                      type="text"
                      value={profile.contact[field.key as keyof typeof profile.contact]}
                      onChange={(e) =>
                        onUpdateProfile({
                          ...profile,
                          contact: {
                            ...profile.contact,
                            [field.key]: e.target.value,
                          },
                        })
                      }
                      placeholder={field.placeholder}
                      className="h-10 w-full rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#091224] px-3 text-sm focus:border-[#C8A45E] focus:outline-none"
                    />
                  </div>
                ))}
              </section>

              {/* Verified Animated Counters */}
              <section className="space-y-3 border-t border-[#E5DCC8] dark:border-white/10 pt-6">
                <h3 className="text-xs font-semibold tracking-wider text-[#9A7530] dark:text-[#ECD9B0]">
                  Verified Animated Statistics (Optional)
                </h3>
                <form onSubmit={handleAddStat} className="grid grid-cols-12 gap-2">
                  <input
                    type="text"
                    value={statLabel}
                    onChange={(e) => setStatLabel(e.target.value)}
                    placeholder="Label (e.g., Years Teaching)"
                    className="col-span-6 h-9 rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#091224] px-3 text-xs focus:border-[#C8A45E] focus:outline-none"
                  />
                  <input
                    type="number"
                    min="1"
                    value={statValue}
                    onChange={(e) => setStatValue(e.target.value)}
                    placeholder="Value"
                    className="col-span-3 h-9 rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#091224] px-2 text-xs focus:border-[#C8A45E] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={statSuffix}
                    onChange={(e) => setStatSuffix(e.target.value)}
                    placeholder="+"
                    className="col-span-1 h-9 rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#091224] px-1 text-center text-xs focus:border-[#C8A45E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Add verified statistic"
                    className="col-span-2 inline-flex h-9 items-center justify-center rounded-sm bg-[#0B152B] dark:bg-[#C8A45E] text-white dark:text-[#0B152B] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </form>
                {profile.verifiedStats.length > 0 && (
                  <ul className="divide-y divide-[#E5DCC8] dark:divide-white/10">
                    {profile.verifiedStats.map((stat) => (
                      <li key={stat.id} className="flex items-center justify-between py-2 text-xs">
                        <span>
                          <strong className="tabular-nums">{stat.value}{stat.suffix}</strong> — {stat.label}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateProfile({
                              ...profile,
                              verifiedStats: profile.verifiedStats.filter((s) => s.id !== stat.id),
                            })
                          }
                          className="text-[#1C315C]/60 dark:text-white/55 hover:text-rose-600 cursor-pointer"
                          aria-label={`Remove ${stat.label}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              {/* Biography */}
              <section className="space-y-3 border-t border-[#E5DCC8] dark:border-white/10 pt-6">
                <h3 className="text-xs font-semibold tracking-wider text-[#9A7530] dark:text-[#ECD9B0]">
                  Opening Biography
                </h3>
                <textarea
                  rows={4}
                  value={profile.aboutBiography}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, aboutBiography: e.target.value })
                  }
                  className="w-full rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#091224] px-3 py-2.5 text-sm leading-relaxed focus:border-[#C8A45E] focus:outline-none"
                />
              </section>

              {/* Milestones */}
              <section className="space-y-4 border-t border-[#E5DCC8] dark:border-white/10 pt-6">
                <h3 className="text-xs font-semibold tracking-wider text-[#9A7530] dark:text-[#ECD9B0]">
                  Academic Journey Milestones
                </h3>
                <form
                  onSubmit={handleAddMilestone}
                  className="space-y-3 rounded-sm border border-[#E5DCC8] dark:border-white/10 bg-white/70 dark:bg-[#091224]/70 p-4"
                >
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={newPeriod}
                      onChange={(e) => setNewPeriod(e.target.value)}
                      placeholder="Year / Period"
                      className="h-9 rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#0B152B] px-3 text-xs focus:border-[#C8A45E] focus:outline-none"
                    />
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as MilestoneCategory)}
                      className="h-9 rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#0B152B] px-2 text-xs focus:border-[#C8A45E] focus:outline-none"
                    >
                      {MILESTONE_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Milestone title"
                    className="h-9 w-full rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#0B152B] px-3 text-xs focus:border-[#C8A45E] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                    placeholder="Institution or subtitle"
                    className="h-9 w-full rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#0B152B] px-3 text-xs focus:border-[#C8A45E] focus:outline-none"
                  />
                  <textarea
                    rows={2}
                    value={newDesc}
                    onChange={(e) => setNewDesc(e.target.value)}
                    placeholder="Brief verified description..."
                    className="w-full rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#0B152B] px-3 py-2 text-xs focus:border-[#C8A45E] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#0B152B] dark:bg-[#C8A45E] px-4 text-xs font-medium text-white dark:text-[#0B152B] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Milestone
                  </button>
                </form>

                <ul className="divide-y divide-[#E5DCC8] dark:divide-white/10">
                  {profile.milestones.map((m) => (
                    <li key={m.id} className="flex items-start justify-between gap-3 py-3">
                      <div className="min-w-0">
                        <p className="text-xs text-[#9A7530] dark:text-[#ECD9B0]">
                          {m.period} · {m.category}
                        </p>
                        <p className="text-sm font-medium truncate">{m.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProfile({
                            ...profile,
                            milestones: profile.milestones.filter((item) => item.id !== m.id),
                          })
                        }
                        aria-label={`Remove milestone ${m.title}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-sm text-[#1C315C]/60 dark:text-white/55 hover:text-rose-600 cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="flex items-center justify-between border-t border-[#E5DCC8] dark:border-white/10 px-6 py-4">
              <button
                type="button"
                onClick={onResetProfile}
                className="inline-flex items-center gap-1.5 text-xs text-[#1C315C]/70 dark:text-white/65 hover:text-rose-600 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Defaults
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center rounded-sm bg-[#0B152B] dark:bg-[#C8A45E] px-5 text-xs font-semibold text-white dark:text-[#0B152B] cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
