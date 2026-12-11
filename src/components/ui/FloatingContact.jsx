import { CONTACT } from '../../data/site';
import { Mail, WhatsAppIcon } from './Icons';

/** Persistent quick-contact dock (email + WhatsApp), same targets as before. */
export default function FloatingContact() {
  const base = 'group relative grid place-items-center w-12 h-12 shadow-[var(--shadow-lift)] transition-transform duration-300 hover:-translate-y-1';
  return (
    <div className="fixed right-4 bottom-4 md:right-6 md:bottom-6 z-40 flex flex-col gap-2.5">
      <a href={`mailto:${CONTACT.email}`} aria-label="Email Flux Creative Technologies" className={`${base} bg-[var(--bg-2)] text-[var(--fg)] border border-[var(--line-2)]`}>
        <Mail className="w-5 h-5" />
        <Tip>Email us</Tip>
      </a>
      <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Chat with Flux on WhatsApp" className={`${base} bg-[var(--brand)] text-white`}>
        <WhatsAppIcon className="w-6 h-6" />
        <Tip>WhatsApp</Tip>
      </a>
    </div>
  );
}

function Tip({ children }) {
  return (
    <span className="pointer-events-none absolute right-[calc(100%+10px)] top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1.5 text-xs font-semibold bg-[var(--fg)] text-[var(--bg)] opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100">
      {children}
    </span>
  );
}
