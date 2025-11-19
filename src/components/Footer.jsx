import { Link } from 'react-router-dom';
import FluxLogo from '../assets/flux_nav_logo.svg';
import Facebook from '../assets/facebook.svg';
import Twitter from '../assets/twitter.svg';
import LinkedIn from '../assets/linkedin.svg';
import Instagram from '../assets/instagram.svg'
import Mail from '../assets/mail.svg';
import Phone from '../assets/phone.svg';
import Location from '../assets/location.svg';

export default function Footer () {
    return (
        <footer id='footer' className='py-[50px] px-6 lg:px-[81px] bg-[#191919] border-t border-[#262626]'>
            <div className='flex flex-col border-b border-[#262626]'>
                <div className='flex flex-col lg:flex-row justify-between items-center pb-[50px] gap-y-5'>
                    <div className='py-4'>
                        <Link to="/">
                            <img src={FluxLogo} alt="Flux Logo" width={110} />
                        </Link>
                    </div>
                    <ul className='flex flex-col lg:flex-row gap-[30px] list-none'>
                        <li className='font-barlow font-medium text-[14px] leading-[150%] text-[#E6E6E6] hover:text-[#3B82F6]'><a href="#home">Home</a></li>
                        <li className='font-barlow font-medium text-[14px] leading-[150%] text-[#E6E6E6] hover:text-[#3B82F6]'><a href="#about">About</a></li>
                        <li className='font-barlow font-medium text-[14px] leading-[150%] text-[#E6E6E6] hover:text-[#3B82F6]'><Link to="/services">Services</Link></li>
                        <li className='font-barlow font-medium text-[14px] leading-[150%] text-[#E6E6E6] hover:text-[#3B82F6]'><Link to="/work">Work</Link></li>
                        <li className='font-barlow font-medium text-[14px] leading-[150%] text-[#E6E6E6] hover:text-[#3B82F6]'><a href="#process">Our Process</a></li>
                        <li className='font-barlow font-medium text-[14px] leading-[150%] text-[#E6E6E6] hover:text-[#3B82F6]'><a href="#pricing">Pricing</a></li>
                        <li className='font-barlow font-medium text-[14px] leading-[150%] text-[#E6E6E6] hover:text-[#3B82F6]'><a href="#contact">Contact</a></li>
                    </ul>
                    <div className='py-3.5 px-3.5 border border-[#262626] rounded-xl flex flex-col lg:flex-row items-center gap-5'>
                        <p className='font-barlow font-medium text-[14px] leading-[150%] text-[#E6E6E6]'>Stay Connected</p>
                        <div className='flex gap-3.5'>

                            <a href="https://www.facebook.com/share/16KmHysipC/?mibextid=wwXIfr" className='hover:scale-105 ease-in-out transition-all duration-100' target='blank'>
                                <img src={Facebook} alt="Facebook" width={60} />
                            </a>
                            <a href="" className='hover:scale-105 ease-in-out transition-all duration-100' target='blank'>
                                <img src={Twitter} alt="Twitter" width={60} />
                            </a>
                            <a href="https://www.linkedin.com/company/flux-creative-technologies/" className='hover:scale-105 ease-in-out transition-all duration-100' target='blank'>
                                <img src={LinkedIn} alt="LinkedIn" width={60} />
                            </a>
                            <a href="https://www.instagram.com/fluxcreativetechnologies?igsh=MnZkMmZhNjN6Ym02&utm_source=qr" target='blank'>
                                <div className="relative group p-[1px] rounded-lg hover:scale-105 transition-all duration-100 ease-in-out bg-gradient-to-b from-[#2E2E2E] to-transparent">
                                    <div className='flex items-center rounded-lg p-5 bg-gradient-to-b from-[#242424] to-transparent'>
                                        <img src={Instagram} alt="Instagram" width={24} />
                                    </div>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='pt-[50px] flex flex-col lg:flex-row justify-between items-center gap-y-5'>
                <div className='flex flex-col lg:flex-row gap-[30px]'>
                    <div className='flex gap-2.5'>
                        <img src={Mail} alt="Mail Icon" width={21} />
                        <a href="mailto:info@fluxtechnologies.com" className='font-barlow font-normal text-[14px] leading-[150%] text-[#E6E6E6]'>fluxcreativetech@gmail.com <br /> admin@fluxtechnologies.com</a>
                    </div>
                    <div className='flex gap-2.5'>
                        <img src={Phone} alt="Phone Icon" width={21} />
                        <a href="tel:+2348160336224" className='font-barlow font-normal text-[14px] leading-[150%] text-[#E6E6E6]'>+2349019338724</a>
                    </div>
                    <div className='flex gap-2.5'>
                        <img src={Location} alt="Location Icon" width={21} />
                        <p className='font-barlow font-normal text-[14px] leading-[150%] text-[#E6E6E6]'>Lagos, Nigeria.</p>
                    </div>
                </div>
                <p className='font-barlow font-normal text-[14px] leading-[150%] text-[#98989A]'>
                    &copy; {new Date().getFullYear()} Flux Creative Technologies LTD | Developed by <span className='text-[#3B82F6]'>Flux Team</span>
                </p>
            </div>
        </footer>
    )
}