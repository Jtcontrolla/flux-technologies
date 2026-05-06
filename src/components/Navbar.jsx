import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import FluxLogo from '../assets/fluxlogo.png';
import Bars from '../assets/bars-3.svg';
import X_Mark from '../assets/x-mark.svg';


export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuRef = useRef(null);
    const location = useLocation();

    // Scroll Listener
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Click Outside Handler
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMobileMenuOpen(false);
            }
        };

        if (mobileMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        } else {
            document.removeEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [mobileMenuOpen]);

    const navLinks = [
        { name: 'Home', link: '#home' },
        { name: 'About', link: '#about' },
        { name: 'Services', link: '/services' },
        { name: 'Work', link: '/work' },
        { name: 'Our Process', link: '#process' },
        { name: 'Pricing', link: '#pricing' },
    ];

    const isOnHomePage = location.pathname === '/' || location.pathname === '/Flux-Technologies';

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out
            ${scrolled ? 'bg-[#191919]/30 backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] border-b border-white/20' : 'bg-[#191919] border-b border-[#262626]'}
            lg:px-[81px] lg:py-6 px-6 py-4 flex justify-between items-center`}>

            {/* Logo */}
            <div>
                <Link to="/">
                    <div className='flex items-center gap-2.5'>
                        <img src={FluxLogo} alt="Flux Logo" className='w-[126px] h-auto' id="icon"/>
                        <h1 className='text-white' id="Logo">FLUX CREATIVE TECHNOLOGIES</h1>
                    </div>
                    
                </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className='hidden gap-x-[30px] lg:flex items-center' id="navLinks">
                {navLinks.map((item, index) => {
                    const isHash = item.link.startsWith('#');

                    if (isHash && !isOnHomePage) {
                        return (
                            <Link
                                key={index}
                                to={`/${item.link}`}
                                className='font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                                hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all ease-in-out'
                            >
                                {item.name}
                            </Link>
                        );
                    }

                    return isHash ? (
                        <a
                            key={index}
                            href={item.link}
                            className='font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                            hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all ease-in-out'
                        >
                            {item.name}
                        </a>
                    ) : (
                        <Link
                            key={index}
                            to={item.link}
                            className='font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                            hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all ease-in-out'
                        >
                            {item.name}
                        </Link>
                    );
                })}
            </div>

            {/* Contact Button */}
            <div className='hidden lg:block' id="contactBtn">
                <a href="#contact">
                    <motion.button
                        className='bg-[#3B82F6] px-4 py-2 rounded-lg font-barlow font-medium text-1 leading-[150%] tracking-[0%] text-[#f2f2f2]
                        hover:bg-[#2563EB] hover:font-semibold transition-all duration-300 ease-in-out cursor-pointer'
                        whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                        Contact Us
                    </motion.button>
                </a>
            </div>

            {/* Hamburger Icon */}
            <div className='lg:hidden z-50'>
                <button onClick={() => setMobileMenuOpen(true)} className='text-[#E6E6E6] text-3xl'>
                    <img src={Bars} alt="Bars" />
                </button>
            </div>

            {/* Mobile Navigation Links */}
            <div
                ref={menuRef}
                className={`fixed top-0 left-0 w-[80%] h-screen max-w-[300px] bg-[#191919] backdrop-blur-md shadow-md py-6 px-6
                flex flex-col gap-4 z-50 transition-transform duration-300 lg:hidden ${
                    mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
                }`}>

                {/* X Icon inside the sidebar */}
                <div className='flex justify-end'>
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
                                className='font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                                hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all'
                            >
                                {item.name}
                            </Link>
                        );
                    }

                    return isHash ? (
                        <a
                            key={index}
                            href={item.link}
                            onClick={() => setMobileMenuOpen(false)}
                            className='font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                            hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all'
                        >
                            {item.name}
                        </a>
                    ) : (
                        <Link
                            key={index}
                            to={item.link}
                            onClick={() => setMobileMenuOpen(false)}
                            className='font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#E6E6E6]
                            hover:bg-[#262626] hover:font-semibold hover:px-6 hover:py-3.5 hover:rounded-lg transition-all'
                        >
                            {item.name}
                        </Link>
                    );
                })}
                
                <a href="#contact">
                    <motion.button
                        className='bg-[#3B82F6] px-6 py-4 rounded-lg font-barlow font-medium text-lg leading-[150%] tracking-[0%] text-[#262626]
                        hover:bg-[#2563EB] hover:font-semibold transition-all ease-in-out duration-300 cursor-pointer'
                        whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                        Contact Us
                    </motion.button>
                </a>
                
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 bg-black/30 z-30 lg:hidden"></div>
            )}
        </nav>
    );
}