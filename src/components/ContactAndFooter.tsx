import React, { useState } from 'react';
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Linkedin,
  Mail,
  PenLine,
  Phone,
  Send,
} from 'lucide-react';
import { DYPCOEI_URL } from '../data/defaultPortfolio';
import { ContactDetails, SavedInquiry } from '../types/portfolio';

interface ContactAndFooterProps {
  contact: ContactDetails;
  onOpenEditor: () => void;
  onSubmitInquiry: (inquiry: SavedInquiry) => void;
  savedInquiriesCount: number;
}

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({
  contact,
  onOpenEditor,
  onSubmitInquiry,
  savedInquiriesCount,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please complete your name, email address, and message.');
      return;
    }
    setErrorMsg('');
    onSubmitInquiry({
      id: `inq-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || 'Academic Inquiry',
      message: message.trim(),
      createdAt: new Date().toLocaleString(),
    });
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <>
      {/* SECTION 12: CONTACT & PROFESSIONAL CONNECTION */}
      <section
        id="contact"
        className="bg-[#FDFCF9] dark:bg-[#0D1730] text-[#0B152B] dark:text-[#F4F1EA] py-24 lg:py-32 border-t border-[#E5DCC8] dark:border-white/10"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.16em] text-[#9A7530] dark:text-[#ECD9B0] mb-4">
                Contact &amp; Professional Connection
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.14]">
                Pratiksha Kolhe
              </h2>
              <p className="mt-2 text-sm font-medium text-[#1C315C]/80 dark:text-[#E1DAF0]/80">
                Head of Department — Computer Engineering
              </p>

              <dl className="mt-10 divide-y divide-[#E5DCC8] dark:divide-white/10 border-y border-[#E5DCC8] dark:border-white/10">
                <div className="flex items-start gap-4 py-4">
                  <Building2 className="mt-0.5 h-4 w-4 text-[#9A7530] dark:text-[#ECD9B0] shrink-0" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-wider text-[#1C315C]/60 dark:text-[#E1DAF0]/55">
                      Institution
                    </dt>
                    <dd className="mt-0.5 text-sm">
                      {contact.institution || (
                        <button
                          type="button"
                          onClick={onOpenEditor}
                          className="text-[#2046B8] dark:text-[#9F8EC9] underline underline-offset-4 hover:text-[#9A7530] dark:hover:text-[#ECD9B0] cursor-pointer"
                        >
                          [Insert institution name]
                        </button>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Mail className="mt-0.5 h-4 w-4 text-[#9A7530] dark:text-[#ECD9B0] shrink-0" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-wider text-[#1C315C]/60 dark:text-[#E1DAF0]/55">
                      Official Email
                    </dt>
                    <dd className="mt-0.5 text-sm">
                      {contact.email ? (
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-[#0B152B] dark:text-[#ECD9B0] hover:underline"
                        >
                          {contact.email}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={onOpenEditor}
                          className="text-[#2046B8] dark:text-[#9F8EC9] underline underline-offset-4 hover:text-[#9A7530] dark:hover:text-[#ECD9B0] cursor-pointer"
                        >
                          [Insert verified email]
                        </button>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Phone className="mt-0.5 h-4 w-4 text-[#9A7530] dark:text-[#ECD9B0] shrink-0" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-wider text-[#1C315C]/60 dark:text-[#E1DAF0]/55">
                      Contact Number
                    </dt>
                    <dd className="mt-0.5 text-sm tabular-nums">
                      {contact.phone ? (
                        <a
                          href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                          className="hover:underline"
                        >
                          {contact.phone}
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={onOpenEditor}
                          className="text-[#2046B8] dark:text-[#9F8EC9] underline underline-offset-4 hover:text-[#9A7530] dark:hover:text-[#ECD9B0] cursor-pointer"
                        >
                          [Insert official number]
                        </button>
                      )}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 py-4">
                  <Linkedin className="mt-0.5 h-4 w-4 text-[#9A7530] dark:text-[#ECD9B0] shrink-0" />
                  <div>
                    <dt className="text-[11px] font-medium tracking-wider text-[#1C315C]/60 dark:text-[#E1DAF0]/55">
                      LinkedIn
                    </dt>
                    <dd className="mt-0.5 text-sm">
                      {contact.linkedin ? (
                        <a
                          href={contact.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#2046B8] dark:text-[#7DA0F7] hover:underline"
                        >
                          View Profile <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={onOpenEditor}
                          className="text-[#2046B8] dark:text-[#9F8EC9] underline underline-offset-4 hover:text-[#9A7530] dark:hover:text-[#ECD9B0] cursor-pointer"
                        >
                          [Insert profile URL]
                        </button>
                      )}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                {contact.email && (
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex h-11 items-center gap-2 rounded-sm bg-[#0B152B] dark:bg-[#C8A45E] px-5 text-xs font-semibold tracking-wide text-white dark:text-[#0B152B] hover:bg-[#132242] dark:hover:bg-[#DFC084] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send Direct Email
                  </a>
                )}
                <button
                  type="button"
                  onClick={onOpenEditor}
                  className="inline-flex h-11 items-center gap-2 rounded-sm border border-[#C8A45E]/70 px-5 text-xs font-semibold tracking-wide text-[#0B152B] dark:text-[#ECD9B0] hover:bg-[#C8A45E] hover:text-[#0B152B] transition-colors cursor-pointer"
                >
                  <PenLine className="h-3.5 w-3.5" />
                  Update Contact Details
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-sm border border-[#E5DCC8] dark:border-white/10 bg-[#FAF8F3] dark:bg-[#091224] p-7 sm:p-10">
                <h3 className="font-serif text-2xl sm:text-3xl font-medium">
                  Send a Message
                </h3>
                <p className="mt-2 text-sm text-[#1C315C]/75 dark:text-[#E1DAF0]/70">
                  For academic collaboration, student guidance, institutional invitations,
                  or department inquiries.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-sm border border-[#C8A45E]/50 bg-[#FAF4E6]/80 dark:bg-[#132242] p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-[#9A7530] dark:text-[#ECD9B0] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-serif text-xl font-medium text-[#0B152B] dark:text-white">
                          Thank you — your message has been recorded.
                        </p>
                        <p className="mt-1.5 text-sm text-[#1C315C]/80 dark:text-[#E1DAF0]/75 leading-relaxed">
                          Saved in this browser session ({savedInquiriesCount}{' '}
                          {savedInquiriesCount === 1 ? 'inquiry' : 'inquiries'} total).
                          {contact.email
                            ? ' You may also reach out directly using the official email button.'
                            : ' Add an official email address in Personalize Profile to enable direct email links.'}
                        </p>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="mt-4 text-xs font-semibold text-[#2046B8] dark:text-[#ECD9B0] underline underline-offset-4 cursor-pointer"
                        >
                          Send another message
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium tracking-wide text-[#1C315C] dark:text-[#E1DAF0]/85 mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          className="h-11 w-full rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#0D1730] px-4 text-sm text-[#0B152B] dark:text-white placeholder:text-[#1C315C]/40 dark:placeholder:text-white/35 focus:border-[#C8A45E] focus:outline-none"
                          required
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium tracking-wide text-[#1C315C] dark:text-[#E1DAF0]/85 mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@institution.edu"
                          className="h-11 w-full rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#0D1730] px-4 text-sm text-[#0B152B] dark:text-white placeholder:text-[#1C315C]/40 dark:placeholder:text-white/35 focus:border-[#C8A45E] focus:outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-medium tracking-wide text-[#1C315C] dark:text-[#E1DAF0]/85 mb-2"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Mentorship, academic collaboration, or department inquiry"
                        className="h-11 w-full rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#0D1730] px-4 text-sm text-[#0B152B] dark:text-white placeholder:text-[#1C315C]/40 dark:placeholder:text-white/35 focus:border-[#C8A45E] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium tracking-wide text-[#1C315C] dark:text-[#E1DAF0]/85 mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your note here..."
                        className="w-full rounded-sm border border-[#D8CEB8] dark:border-white/15 bg-white dark:bg-[#0D1730] px-4 py-3 text-sm text-[#0B152B] dark:text-white placeholder:text-[#1C315C]/40 dark:placeholder:text-white/35 focus:border-[#C8A45E] focus:outline-none resize-y"
                        required
                      />
                    </div>

                    {errorMsg && (
                      <p className="text-xs text-rose-600 dark:text-rose-300" role="alert">
                        {errorMsg}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex h-12 items-center gap-2 rounded-sm bg-[#0B152B] dark:bg-[#C8A45E] px-7 text-xs font-semibold tracking-wide text-white dark:text-[#0B152B] hover:bg-[#132242] dark:hover:bg-[#DFC084] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E]"
                    >
                      <Send className="h-3.5 w-3.5" />
                      Submit Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 16: FOOTER — MANDATORY DYPCOEI INCUBATION CENTRE CREDIT */}
      <footer className="bg-[#070E1D] text-white border-t border-[#C8A45E]/25">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-12 border-b border-white/10">
            <div>
              <p className="font-serif text-3xl sm:text-4xl font-medium text-white">
                Pratiksha Kolhe
              </p>
              <p className="mt-2 text-xs tracking-[0.14em] text-[#ECD9B0]">
                Head of Department · Computer Engineering
              </p>
              <p className="mt-4 font-serif italic text-lg text-white/78 max-w-lg">
                “Leading with kindness. Inspiring through knowledge. Empowering through innovation.”
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap gap-x-6 gap-y-3 text-xs tracking-wide text-white/75"
            >
              <a href="#home" className="hover:text-[#ECD9B0] transition-colors">Home</a>
              <a href="#about" className="hover:text-[#ECD9B0] transition-colors">About</a>
              <a href="#journey" className="hover:text-[#ECD9B0] transition-colors">Journey</a>
              <a href="#leadership" className="hover:text-[#ECD9B0] transition-colors">Leadership</a>
              <a href="#engineering" className="hover:text-[#ECD9B0] transition-colors">Computer Engineering</a>
              <a href="#teaching" className="hover:text-[#ECD9B0] transition-colors">Teaching</a>
              <a href="#gallery" className="hover:text-[#ECD9B0] transition-colors">Gallery</a>
              <a href="#contact" className="hover:text-[#ECD9B0] transition-colors">Contact</a>
            </nav>
          </div>

          <div className="pt-12 flex flex-col items-center text-center">
            <p className="text-[11px] font-medium tracking-[0.22em] text-white/65">
              PROUDLY DESIGNED &amp; DEVELOPED BY
            </p>
            <a
              href={DYPCOEI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-3 inline-flex items-center gap-2 font-serif text-2xl sm:text-3xl font-semibold tracking-[0.06em] text-[#ECD9B0] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45E] rounded-sm"
            >
              <span>DYPCOEI INCUBATION CENTRE</span>
              <ArrowUpRight className="h-5 w-5 opacity-80 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <p className="mt-2 text-xs tracking-[0.16em] text-[#C3B6DF]/90">
              Innovation • Technology • Entrepreneurship
            </p>
            <a
              href={DYPCOEI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 text-xs text-white/60 hover:text-[#ECD9B0] underline underline-offset-4 transition-colors"
            >
              https://dypcoeiincubationcentre.com/index.html
            </a>

            <div className="mt-10 pt-6 w-full border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-white/55">
              <p>
                © {new Date().getFullYear()} Pratiksha Kolhe · Department of Computer Engineering
              </p>
              <p>
                Designed and Developed by{' '}
                <a
                  href={DYPCOEI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ECD9B0] hover:text-white underline underline-offset-4 transition-colors font-medium"
                >
                  DYPCOEI Incubation Centre
                </a>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
