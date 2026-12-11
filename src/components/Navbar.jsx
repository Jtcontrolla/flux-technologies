import { Link, useLocation } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import FluxMark from './ui/FluxMark';
import ThemeToggle from './ui/ThemeToggle';
import Button from './ui/Button';
import { NAV_LINKS, CONTACT } from '../data/site';
import { gsap, useGsap, MOTION_OK } from '../lib/gsap';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const location = useLocation();

  const isOnHomePage = location.pathname === '/' || location.pathname === '/Flux-Technologies';

  // Expose the header height to CSS (used for scroll padding / page offsets).
  useEffect(() => {
    const setH = () => {
      const el = navRef.current;
      if (!el) return;
      document.documentElement.style.setProperty('--nav-h', `${Math.ceil(el.getBoundingClientRect().height)}px`);
      document.documentElement.style.setProperty('--navbar-h', `${Math.ceil(el.getBoundingClientRect().height)}px`);
    };
    setH();
    window.addEventListener('resize', setH);
    return () => window.removeEventListener('resize', setH);
  }, []);

  // Solid on scroll; tuck away when scrolling down, return when scrolling up.
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 20);
        setHidden(y > 400 && y > lastY + 4);
        if (y < lastY - 4 || y < 400) setHidden(false);
        lastY = y;
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu on route change.
  useEffect(() => { setMobileMenuOpen(false); }, [location.pathname, location.hash]);

  // Lock scroll + Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Keep keyboard focus inside the menu: the page behind it is inert.
    const behind = [document.getElementById('main'), document.querySelector('footer')].filter(Boolean);
    behind.forEach((el) => el.setAttribute('inert', ''));
    const onKey = (e) => { if (e.key === 'Escape') { setMobileMenuOpen(false); toggleRef.current?.focus(); } };
    document.addEventListener('keydown', onKey);
    menuRef.current?.querySelector('a, button')?.focus();
    return () => {
      document.body.style.overflow = prev;
      behind.forEach((el) => el.removeAttribute('inert'));
      document.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  // Menu open/close choreography.
  useGsap((_, mm) => {
    const panel = menuRef.current;
    if (!panel) return;
    mm.add(MOTION_OK, () => {
      if (mobileMenuOpen) {
        gsap.fromTo(panel, { clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' }, { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 0.8, ease: 'expo.inOut' });
        gsap.from(panel.querySelectorAll('[data-menu-item]'), { yPercent: 110, duration: 0.9, stagger: 0.05, delay: 0.25, ease: 'expo.out' });
        gsap.from(panel.querySelectorAll('[data-menu-fade]'), { autoAlpha: 0, y: 16, duration: 0.8, delay: 0.5 });
      }
    });
  }, navRef, [mobileMenuOpen]);

  // Entrance of the bar itself on first load.
  useGsap((_, mm) => {
    mm.add(MOTION_OK, () => {
      gsap.from(navRef.current.querySelectorAll('[data-nav-in]'), { y: -24, autoAlpha: 0, duration: 1, stagger: 0.05, delay: isOnHomePage ? 3.1 : 0.1 });
    });
  }, navRef);

  const isActive = (item) => {
    if (item.link.startsWith('#')) return isOnHomePage && location.hash === item.link;
    return location.pathname === item.link;
  };

  const renderLink = (item, { className, onClick, wrap } = {}) => {
    const isHash = item.link.startsWith('#');
    const label = wrap ? wrap(item.name) : item.name;
    const current = isActive(item) ? 'page' : undefined;
    if (isHash && !isOnHomePage) {
      return <Link key={item.name} to={`/${item.link}`} onClick={onClick} className={className}>{label}</Link>;
    }
    if (isHash) {
      return <a key={item.name} href={item.link} onClick={onClick} className={className} aria-current={current}>{label}</a>;
    }
    return <Link key={item.name} to={item.link} onClick={onClick} className={className} aria-current={current}>{label}</Link>;
  };

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <nav
        ref={navRef}
        aria-label="Primary"
        className={`fixed top-0 inset-x-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(.16,1,.3,1)]
          ${mobileMenuOpen ? 'bg-[var(--bg)] border-b border-[var(--line)]' : scrolled ? 'bg-[color-mix(in_oklab,var(--bg)_82%,transparent)] backdrop-blur-xl border-b border-[var(--line)]' : 'border-b border-transparent'}
          ${hidden && !mobileMenuOpen ? '-translate-y-full' : 'translate-y-0'}`}
      >
        <div className="shell flex items-center justify-between h-[72px] md:h-[84px] gap-6">
          {/* Logo */}
          <Link to="/" data-nav-in className="flex items-center gap-3 shrink-0 group" aria-label="Flux Creative Technologies — home">
            <FluxMark className="w-[34px] h-[34px] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:rotate-[-8deg]" title="" aria-hidden="true" />
            <span className="leading-[1] text-[var(--fg)]">
              <span className="block text-[15px] font-[800] tracking-[0.02em]" style={{ fontVariationSettings: "'wdth' 125" }}>FLUX</span>
              <span className="block text-[10px] font-medium tracking-[0.14em] text-[var(--fg-3)] mt-[3px]" style={{ fontVariationSettings: "'wdth' 110" }}>CREATIVE TECHNOLOGIES</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-x-8 xl:gap-x-10" id="navLinks">
            {NAV_LINKS.map((item) => (
              <li key={item.name} data-nav-in>{renderLink(item, { className: 'nav-link' })}</li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span data-nav-in><ThemeToggle /></span>
            <span data-nav-in className="hidden lg:block" id="contactBtn">
              <Button href="/contact" size="sm" arrow={false}>Contact Us</Button>
            </span>
            {/* Mobile toggle */}
            <button
              ref={toggleRef}
              data-nav-in
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden relative w-11 h-11 grid place-items-center border border-[var(--line-2)] text-[var(--fg)]"
            >
              <span className={`absolute h-[2px] w-5 bg-current transition-transform duration-500 ${mobileMenuOpen ? 'rotate-45' : '-translate-y-[4px]'}`} />
              <span className={`absolute h-[2px] w-5 bg-current transition-transform duration-500 ${mobileMenuOpen ? '-rotate-45' : 'translate-y-[4px] scale-x-[0.6] origin-right'}`} />
            </button>
          </div>
        </div>

      </nav>

      {/* Mobile menu: a sibling of <nav>, not a child. The nav is transformed
          (hide-on-scroll), which would make it the containing block for this
          fixed panel and collapse it to the nav's height. */}
        <div
          id="mobile-menu"
          ref={menuRef}
          hidden={!mobileMenuOpen}
          className="lg:hidden fixed inset-x-0 top-[72px] md:top-[84px] bottom-0 z-[49] bg-[var(--bg)] overflow-y-auto overscroll-contain"
        >
          <div className="shell flex flex-col min-h-full py-8">
            <ul className="flex flex-col">
              {NAV_LINKS.map((item) => (
                <li key={item.name} className="overflow-hidden border-b border-[var(--line)]">
                  {renderLink(item, {
                    onClick: () => setMobileMenuOpen(false),
                    className: 'flex items-baseline justify-between py-4 text-[var(--fg)]',
                    wrap: (name) => (
                      <span data-menu-item className="flex w-full items-baseline justify-between">
                        <span className="text-[clamp(2rem,9vw,3.4rem)] font-[750] leading-none tracking-[-0.02em]" style={{ fontVariationSettings: "'wdth' 118" }}>{name}</span>
                        <span aria-hidden="true" className="h-[10px] w-[24px] bg-[var(--brand)]" style={{ clipPath: 'polygon(6px 0,100% 0,calc(100% - 6px) 100%,0 100%)' }} />
                      </span>
                    ),
                  })}
                </li>
              ))}
            </ul>
            <div data-menu-fade className="mt-10">
              <Button href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact Us</Button>
            </div>
            <div data-menu-fade className="mt-auto pt-12 flex flex-col gap-2 t-sm">
              <a href={`mailto:${CONTACT.email}`} className="link-u w-fit">{CONTACT.email}</a>
              <span className="text-[var(--fg-3)]">Lagos, Nigeria.</span>
            </div>
          </div>
        </div>
    </>
  );
}
