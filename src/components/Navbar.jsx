import { Link, useLocation } from 'react-router-dom';

// kept for hover/animation buttons


import { useState, useEffect, useRef } from 'react';
import FluxLogo from '../assets/fluxlogo.png';
import Bars from '../assets/bars-3.svg';
import X_Mark from '../assets/x-mark.svg';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const navRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const setNavbarHeightVar = () => {
      const el = navRef.current;
      if (!el) return;
      const h = el.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--navbar-h', `${Math.ceil(h)}px`);
    };

    setNavbarHeightVar();
    window.addEventListener('resize', setNavbarHeightVar);
    return () => window.removeEventListener('resize', setNavbarHeightVar);
  }, []);

  useEffect(() => {
    // ensure drawer height/position is correct after first paint (handles font/layout changes)
    requestAnimationFrame(() => {
      const el = navRef.current;
      if (!el) return;
      const h = el.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--navbar-h', `${Math.ceil(h)}px`);
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMobileMenuOpen(false);
    };

    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }

    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', link: '#home' },
    { name: 'About', link: '#about' },
    { name: 'Services', link: '/services' },
    { name: 'Work', link: '/work' },
    { name: 'Our Process', link: '#process' },
    { name: 'Pricing', link: '/pricing' },
  ];

  const isOnHomePage = location.pathname === '/' || location.pathname === '/Flux-Technologies';

  const fluxGradient = 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)';

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out
            ${scrolled ? 'bg-[#191919]/30 backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border-b border-white/20' : 'bg-[#191919] border-b border-[#262626]'}
            lg:px-[81px] lg:py-6 px-6 py-4 flex justify-between items-center`}
    >
      {/* Logo */}
      <div>
        <Link to="/">
          <div className="flex items-center gap-2.5">
            <img src={FluxLogo} alt="Flux Logo" className="w-[126px] h-auto" id="icon" />
            <h1 className="text-white" id="Logo">
              FLUX CREATIVE TECHNOLOGIES
            </h1>
          </div>
        </Link>
      </div>

      {/* Desktop Navigation Links */}
      <div className="hidden gap-x-[30px] lg:flex items-center" id="navLinks">
        {navLinks.map((item, index) => {
          const isHash = item.link.startsWith('#');

          if (isHash && !isOnHomePage) {
            return (
              <Link
                key={index}
                to={`/${item.link}`}
                className="font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                                hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all ease-in-out"
              >
                {item.name}
              </Link>
            );
          }

          if (isHash) {
            return (
              <a
                key={index}
                href={item.link}
                className="font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                                hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all ease-in-out"
              >
                {item.name}
              </a>
            );
          }

          return (
            <Link
              key={index}
              to={item.link}
              className="font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                                hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all ease-in-out"
            >
              {item.name}
            </Link>
          );
        })}
      </div>

      {/* Contact Button */}
      <div className="hidden lg:block" id="contactBtn">
        <a href="/contact" className="block">
          <button
            className="px-4 py-2 rounded-lg font-barlow font-medium text-1 leading-[150%] tracking-[0%] text-[#f2f2f2] cursor-pointer"
            style={{ background: fluxGradient, borderRadius: 0 }}
            whileHover={{ boxShadow: '0 0 8px rgba(0,194,255,0.9)' }}
          >
            Contact Us
          </button>
        </a>
      </div>

      {/* Hamburger Icon */}
      <div className="lg:hidden z-50">
        <button onClick={() => setMobileMenuOpen(true)} className="text-[#E6E6E6] text-3xl">
          <img src={Bars} alt="Bars" />
        </button>
      </div>

      {/* Mobile Navigation Links */}
      <div
        ref={menuRef}
        className={`fixed left-0 w-[80%] h-auto max-h-[calc(100vh-var(--navbar-h))] top-[var(--navbar-h)] max-w-[300px] bg-[#191919] backdrop-blur-md shadow-md py-6 px-6
                flex flex-col gap-4 z-50 overflow-y-auto transition-transform duration-300 lg:hidden ${
                  mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
      >
        {/* X Icon inside the sidebar */}
        <div className="flex justify-end">
          <button onClick={() => setMobileMenuOpen(false)}>
            <img src={X_Mark} alt="Close Menu" className="w-8 h-8" />
          </button>
        </div>

        {navLinks.map((item, index) => {
          const isHash = item.link.startsWith('#');

          if (isHash && !isOnHomePage) {
            return (
              <Link
                key={index}
                to={`/${item.link}`}
                onClick={() => setMobileMenuOpen(false)}
                className="font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                                hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all"
              >
                {item.name}
              </Link>
            );
          }

          if (isHash) {
            return (
              <a
                key={index}
                href={item.link}
                onClick={() => setMobileMenuOpen(false)}
                className="font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                                hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all"
              >
                {item.name}
              </a>
            );
          }

          return (
            <Link
              key={index}
              to={item.link}
              onClick={() => setMobileMenuOpen(false)}
              className="font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                                hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all"
            >
              {item.name}
            </Link>
          );
        })}

        <a href="/contact">
          <button
            className="px-6 py-4 rounded-lg font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#f2f2f2] cursor-pointer hover:shadow-[0_0_8px_rgba(0,194,255,0.9)] transition-shadow"
            style={{ background: fluxGradient, borderRadius: 0 }}
          >
            Contact Us
          </button>
        </a>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && <div className="fixed inset-0 bg-black/30 z-30 lg:hidden" />}
    </nav>
  );
}

