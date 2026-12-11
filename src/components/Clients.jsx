import Unicus from '../assets/optimized/logo-Unicus.webp';
import Seiya from '../assets/optimized/logo-SFAclient.webp';
import Famous from '../assets/optimized/logo-Famous.webp';
import Campus from '../assets/optimized/logo-CampusMarket.webp';
import Jeropay from '../assets/optimized/logo-Jeropay.webp';
import Flux from '../assets/optimized/logo-fluxx.webp';
import Flynn from '../assets/optimized/logo-flynnp.webp';
import TED from '../assets/optimized/logo-TEDx.webp';

const LOGOS = [
    { src: Unicus, alt: 'Unicus' },
    { src: Seiya, alt: 'Seiya' },
    { src: Famous, alt: 'Famous' },
    { src: Campus, alt: 'Campus' },
    { src: Jeropay, alt: 'Jeropay' },
    { src: Flux, alt: 'Flux' },
    { src: Flynn, alt: 'Flynn' },
    { src: TED, alt: 'TED' },
];

export default function clients () {
    return (
        <section id="clients" className="border-t border-[var(--line)] py-16 md:py-20" aria-labelledby="clients-title">
            <div className="shell grid gap-10 lg:grid-cols-12 items-center">
                <h2 id="clients-title" className="lg:col-span-2 t-meta text-[var(--fg)] flex items-center gap-3">
                    <span aria-hidden="true" className="bar w-6" style={{ '--bar-h': '7px' }} />
                    Clients/Partners
                </h2>
                <ul data-reveal-group className="lg:col-span-10 grid grid-cols-4 sm:grid-cols-8 gap-px bg-[var(--line)] border border-[var(--line)]">
                    {LOGOS.map((l) => (
                        <li key={l.alt} className="group grid place-items-center aspect-square bg-white">
                            <img src={l.src} alt={l.alt} width={64} height={64} loading="lazy" decoding="async"
                                 className="w-[56%] h-auto object-contain grayscale opacity-70 transition duration-500 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110" />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
