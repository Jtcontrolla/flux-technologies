import { Link } from 'react-router-dom';
import { FaFacebookF, FaXTwitter, FaLinkedinIn, FaInstagram } from 'react-icons/fa6';
import FluxMark from './ui/FluxMark';
import NewsletterBand from './NewsletterBand';
import { Mail } from './ui/Icons';

const SITEMAP = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Services', to: '/services' },
    { name: 'Work', to: '/work' },
    { name: 'Pricing', to: '/pricing' },
    { name: 'Contact', to: '/contact' },
];

const SOCIAL = [
    { label: 'Facebook', href: 'https://www.facebook.com/share/16KmHysipC/?mibextid=wwXIfr', Icon: FaFacebookF },
    // The original Twitter link has no URL. It is kept here and hidden until
    // one is added, so the footer never shows a dead link.
    { label: 'Twitter', href: '', Icon: FaXTwitter },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/flux-creative-technologies/', Icon: FaLinkedinIn },
    { label: 'Instagram', href: 'https://www.instagram.com/fluxcreativetechnologies?igsh=MnZkMmZhNjN6Ym02&utm_source=qr', Icon: FaInstagram },
];

export default function Footer () {
    return (
        <footer id='footer' className='relative overflow-hidden bg-[var(--bg-2)] border-t border-[var(--line)]'>
            <div className="shell">
                <NewsletterBand />

                <div className='grid gap-12 py-16 md:grid-cols-12'>
                    <div className='md:col-span-4'>
                        <Link to="/" className="inline-flex items-center gap-3" aria-label="Flux Creative Technologies — home">
                            <FluxMark className="w-11 h-11" title="" aria-hidden="true" />
                            <span className="text-[1.05rem] font-[800] tracking-[0.02em]" style={{ fontVariationSettings: "'wdth' 125" }}>FLUX</span>
                        </Link>
                        <div className='mt-10'>
                            <p className='t-sm font-[600] text-[var(--fg)]'>Stay Connected</p>
                            <ul className='mt-4 flex gap-2'>
                                {SOCIAL.filter((item) => item.href).map((item) => {
                                    const { label, href } = item;
                                    const SocialIcon = item.Icon;
                                    return (
                                    <li key={label}>
                                        <a href={href} target='blank' rel="noopener noreferrer" aria-label={label}
                                           className='grid place-items-center w-11 h-11 border border-[var(--line-2)] text-[var(--fg)] hover:bg-[var(--brand)] hover:border-[var(--brand)] hover:text-white transition-colors duration-300'>
                                            <SocialIcon className="w-4 h-4" />
                                        </a>
                                    </li>
                                );
                                })}
                            </ul>
                        </div>
                    </div>

                    <nav aria-label="Footer" className='md:col-span-3 md:col-start-6'>
                        <ul className='flex flex-col gap-3'>
                            {SITEMAP.map((l) => (
                                <li key={l.to}><Link to={l.to} className='font-[500] text-[var(--fg-2)] hover:text-[var(--brand-text)] transition-colors'>{l.name}</Link></li>
                            ))}
                        </ul>
                    </nav>

                    <address className='md:col-span-4 not-italic flex flex-col gap-6 t-sm'>
                        <div className='flex gap-3'>
                            <Mail className="w-5 h-5 shrink-0 mt-0.5 text-[var(--brand-text)]" />
                            <a href="mailto:info@fluxtechnologies.com" className='text-[var(--fg)] hover:text-[var(--brand-text)] transition-colors'>info@fluxcreativetech.com<br />fluxcreativetech@gmail.com </a>
                        </div>
                        <div className='flex gap-3'>
                            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0 mt-0.5 text-[var(--brand-text)]" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg>
                            <a href="tel:+2348160336224" className='text-[var(--fg)] hover:text-[var(--brand-text)] transition-colors'>+2349019338724</a>
                        </div>
                        <div className='flex gap-3'>
                            <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 shrink-0 mt-0.5 text-[var(--brand-text)]" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.7"/><circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.7"/></svg>
                            <p className='m-0 text-[var(--fg)]'>Lagos, Nigeria.</p>
                        </div>
                    </address>
                </div>
            </div>

            {/* Oversized wordmark */}
            <div aria-hidden="true" className="relative select-none pointer-events-none overflow-hidden">
                <div className="shell">
                    <p className="m-0 font-[900] leading-[0.72] tracking-[-0.06em] text-[22vw] lg:text-[19.5vw] t-outline opacity-40 translate-y-[12%]" style={{ fontVariationSettings: "'wdth' 125", WebkitTextStrokeColor: 'var(--line-2)' }}>
                        FLUX
                    </p>
                </div>
            </div>

            <div className="relative border-t border-[var(--line)] bg-[var(--bg-2)]">
                <div className='shell py-6 flex flex-col md:flex-row justify-between gap-3'>
                    <p className='m-0 t-sm text-[var(--fg-3)]'>
                        &copy; {new Date().getFullYear()} Flux Creative Technologies LTD | Developed by <span className='t-brand font-[600]'>Flux Team</span>
                        <span> · </span>
                        <Link to="/privacy-policy" className='hover:text-[var(--fg)] underline-offset-4 hover:underline'>Privacy Policy</Link>
                    </p>
                </div>
            </div>
        </footer>
    )
}
