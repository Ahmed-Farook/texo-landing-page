import React from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

const faqs: FAQItem[] = [
  {
    question: 'Is texō really free and open source?',
    answer:
      'Yes. texō is free, has no subscription, and is open source under the MIT License. The source code for the web app, the desktop apps and the Android app is public on GitHub.',
  },
  {
    question: 'Can I use texō without creating an account?',
    answer:
      'Yes. Notes are saved on your device as you type, in the local storage of the app or browser. You only need an account to sync between devices. The desktop and Android apps open without a connection. The web app needs one to load.',
  },
  {
    question: 'How does texō encrypt synced notes?',
    answer:
      'Your device derives a 256-bit key from your password using PBKDF2 with SHA-256, then encrypts each note with AES-GCM before uploading it. The same password signs you in to Supabase, which handles accounts, so it is sent to Supabase over HTTPS when you sign in.',
    link: { href: '/security', label: 'Read what is and is not encrypted' },
  },
  {
    question: 'What happens if I forget my password?',
    answer:
      'texō cannot recover it. Your password creates the key that decrypts your synced notes, and the app has no password reset today. If one of your devices is still signed in, export your notes from it before you sign out.',
    link: { href: '/security#forgotten-password', label: 'More about forgotten passwords' },
  },
  {
    question: 'Can I import notes from Apple Notes, Notion or Obsidian?',
    answer:
      'Yes, as files. Export your notes as Markdown, plain text or HTML, then choose Import Notes in texō. It accepts .md, .txt and .html files, or a .zip of them. Images, tables and links in Markdown files are not converted.',
    link: { href: '/import', label: 'See the steps for each app' },
  },
  {
    question: 'Is there a texō app for iPhone, iPad or Linux?',
    answer:
      'Not yet. On those devices you can use the web app at texo-notes.vercel.app in a browser. The downloadable apps are for macOS, Windows and Android.',
  },
  {
    question: 'What should I do if macOS blocks texō or says it is damaged?',
    answer:
      'texō is not notarized by Apple, so macOS blocks it the first time.\n\n1. Move texō to your Applications folder and try to open it once.\n2. Open System Settings, then Privacy & Security, and click "Open Anyway".\n3. If macOS says the app is damaged, open Terminal and run:\nxattr -cr /Applications/texo.app',
    link: { href: '/install#macos', label: 'Full macOS install steps' },
  },
  {
    question: 'What should I do if Windows SmartScreen warns about texō?',
    answer:
      'SmartScreen shows "Windows protected your PC" because the installer is not code-signed.\n\n1. Click "More info" on the warning.\n2. Click "Run anyway".\n\nOnly do this for a file you downloaded from the texō GitHub releases page.',
    link: { href: '/install#windows', label: 'Full Windows install steps' },
  },
  {
    question: 'How do in-app updates work?',
    answer:
      'texō checks GitHub Releases for new versions. When one is ready, choose "Update Now" to download and install it on macOS, Windows or Android.',
  },
  {
    question: 'Why does texō use parchment and deep indigo?',
    answer:
      'The warm parchment background (#F5F0E6) is softer than pure white, and the deep indigo (#263950) keeps text easy to read against it. There is a dark theme too.',
  },
];

export const FAQ: React.FC = () => {
  return (
    <section id="faq" className="scroll-mt-16 py-14 sm:py-24 max-w-4xl mx-auto px-4 sm:px-6 space-y-8 sm:space-y-10">
      <div className="text-center space-y-3">
        <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-[#4C627E] dark:text-[#7EAAD0] bg-[#EAE2D2]/80 dark:bg-[#1C2733]">
          Got questions?
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-[#263950] dark:text-[#E8EEF3]">
          Frequently Asked Questions
        </h2>
      </div>

      <div className="space-y-3">
        {/* Native <details> keeps every answer in the HTML, open or closed */}
        {faqs.map((faq, idx) => (
          <details
            key={faq.question}
            open={idx === 0}
            className="group rounded-xl sm:rounded-2xl border border-[#E6E0D5] dark:border-[#223344] bg-[#FAF6EF] dark:bg-[#1C2733] overflow-hidden transition-colors"
          >
            <summary className="p-4 sm:p-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden flex items-center justify-between gap-4 text-sm sm:text-base font-semibold text-[#263950] dark:text-[#E8EEF3] hover:opacity-90">
              <h3>{faq.question}</h3>
              <ChevronDown
                size={18}
                className="shrink-0 text-[#6E7E8E] dark:text-[#8AA0B4] transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <div className="px-4 sm:px-5 pb-5 text-sm text-[#4C627E] dark:text-[#8AA0B4] leading-relaxed border-t border-[#E6E0D5]/60 dark:border-[#223344] pt-3 font-normal">
              <p className="whitespace-pre-line">{faq.answer}</p>
              {faq.link && (
                <a
                  href={faq.link.href}
                  className="inline-block mt-3 font-semibold underline underline-offset-4 text-[#263950] dark:text-[#7EAAD0]"
                >
                  {faq.link.label}
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

