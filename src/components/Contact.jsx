import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import Squares from '../assets/Squares.png';
import ContactImage from '../assets/contact-image.png'
import Logo from '../assets/flux_small_logo.svg';
import Tick from '../assets/Tick.svg'

export default function Contact () {
  const form = useRef();
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState(null);

  // Budget & Currency
  const [currency, setCurrency] = useState('USD');
  const [prevCurrency, setPrevCurrency] = useState('USD');
  const [minBudget, setMinBudget] = useState(300);
  const [maxBudget, setMaxBudget] = useState(3000);
  const currencySymbols = { USD: '$', NGN: '₦', EUR: '€', GBP: '£' };
  const exchangeRates = { USD: 1, NGN: 1440, EUR: 0.92, GBP: 0.80 };
  const currencyMax = { USD: 5000, NGN: 8000000, EUR: 5000, GBP: 4000 };
  const min = 0;
  const step = 100;
  const max = currencyMax[currency];

  // Color Constants
  const BG = '#191919';
  const DIVIDER = 'rgba(255,255,255,0.10)';
  const CARD_BG = 'rgba(255,255,255,0.03)';
  const CARD_BORDER = 'rgba(255,255,255,0.08)';
  const LABEL_TEXT = 'rgba(255,255,255,0.50)';
  const BODY_TEXT = 'rgba(255,255,255,0.70)';
  const SUBLINE_TEXT = 'rgba(255,255,255,0.60)';
  const FEATURE_TEXT = 'rgba(255,255,255,0.70)';
  const GRADIENT = 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)';

  // Currency conversion effect
  useEffect(() => {
    if (currency !== prevCurrency) {
      const fromRate = exchangeRates[prevCurrency];
      const toRate = exchangeRates[currency];
      const conversionFactor = toRate / fromRate;

      setMinBudget(prev => Math.round(prev * conversionFactor));
      setMaxBudget(prev => Math.round(prev * conversionFactor));
      setPrevCurrency(currency);
    }
  }, [currency]);

  const handleMinChange = (e) => {
    const val = Math.min(Number(e.target.value), maxBudget - step);
    setMinBudget(val);
  };

  const handleMaxChange = (e) => {
    const val = Math.max(Number(e.target.value), minBudget + step);
    setMaxBudget(val);
  };

  // Submit function using Resend backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Collect selected reasons
      const selectedReasons = Array.from(
        form.current.querySelectorAll('input[name="reason_contact"]:checked')
      ).map(input => input.value);

      const formData = {
        full_name: form.current.full_name.value,
        from_email: form.current.from_email.value,
        reason_contact: selectedReasons,
        currency,
        minBudget,
        maxBudget,
        message: form.current.message.value,
      };

      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setShowPopup(true);
        form.current.reset();
        setTimeout(() => setShowPopup(false), 3000);
      } else {
        setError("Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="bg-[#191919] px-6 lg:px-[81px]">
      <div className="border border-[#262626]">
        {/* Contact Form */}
        <div className="lg:px-[134px]">
          <div className="lg:p-20 p-1.5 border border-[#262626]">
            <form ref={form} onSubmit={handleSubmit} className="flex flex-col gap-y-10">

              {/* Full Name & Email */}
              <motion.div 
                className="flex flex-col lg:flex-row justify-evenly gap-10"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <div className="flex flex-col gap-5 rounded-lg border border-[#262626] py-6 px-10 bg-[#242424]/50 w-full">
                  <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Full Name</label>
                  <input type="text" name="full_name" className="font-barlow font-normal text-lg leading-[150%] text-[#656567] focus:outline-none focus:text-white border-b border-[#333333]" placeholder="Type Here" required/>
                </div>
                <div className="flex flex-col gap-5 rounded-lg border border-[#262626] py-6 px-10 bg-[#242424]/50 w-full">
                  <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Email</label>
                  <input type="email" name="from_email" className="font-barlow font-normal text-lg leading-[150%] text-[#656567] focus:outline-none focus:text-white border-b border-[#333333]" placeholder="Type Here" required/>
                </div>
              </motion.div>

              {/* Reason for Contact */}
              <motion.div 
                className="flex flex-col gap-10 rounded-xl border border-[#262626] p-10 bg-[#242424]/50 w-full"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Why are you contacting us?</label>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-6 gap-x-2.5">
                  {[
                    { id: 'service1', label: 'Web Design & Development', value: 'Web' },
                    { id: 'service2', label: 'Collaboration', value: 'Collaboration' },
                    { id: 'service3', label: 'Mobile App Design & Development', value: 'Mobile' },
                    { id: 'service4', label: 'Project Management', value: 'Project' },
                    { id: 'service5', label: 'Tech Consulting', value: 'Tech' },
                    { id: 'service6', label: 'Others', value: 'Others' },
                  ].map((item) => (
                    <div key={item.id} className="flex items-center gap-2.5">
                      <input type="checkbox" id={item.id} name="reason_contact" value={item.value} className="hidden"/>
                      <label htmlFor={item.id} className="flex items-center gap-2.5 cursor-pointer text-white font-barlow text-lg leading-[150%]">
                        <span className="custom-checkbox"><img src={Tick} alt="Tick" /></span>
                        {item.label}
                      </label>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Budget & Currency */}
              <motion.div 
                className="flex flex-col gap-10 rounded-xl border border-[#262626] p-10 pb-[65px] bg-[#242424]/50 w-full"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <div className="flex flex-col gap-3.5">
                  <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Your Budget</label>
                  <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="bg-[#242424] border border-[#3B82F6] text-white rounded-md px-3 py-2 text-[16px] font-barlow">
                    <option value="USD">USD ($)</option>
                    <option value="NGN">NGN (₦)</option>
                    <option value="EUR">EUR (€)</option>
                    <option value="GBP">GBP (£)</option>
                  </select>
                  <label className="font-barlow font-normal text-lg leading-[150%] -tracking-[0.6%] text-[#E6E6E6]">
                    Slide to indicate your budget range
                  </label>
                </div>
                <div className="relative w-full">
                  <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#333333] rounded transform -translate-y-1/2 z-0" />
                  <div className="absolute h-1 bg-[#3B82F6] rounded z-10"
                    style={{
                      left: `${(minBudget / max) * 100}%`,
                      right: `${100 - (maxBudget / max) * 100}%`,
                      top: '50%',
                      transform: 'translateY(-50%)',
                    }}/>
                  <span className="absolute text-white text-[16px] font-inter font-medium mt-4 transform -translate-x-1/2" style={{ left: `${(minBudget / max) * 100}%` }}>
                    {currencySymbols[currency]}{minBudget.toLocaleString()}
                  </span>
                  <span className="absolute text-white text-[16px] font-inter font-medium mt-4 transform -translate-x-1/2" style={{ left: `${(maxBudget / max) * 100}%` }}>
                    {currencySymbols[currency]}{maxBudget.toLocaleString()}
                  </span>
                  <input type="range" min={min} max={max} step={step} value={minBudget} onChange={handleMinChange} className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none z-20" name="minBudget"/>
                  <input type="range" min={min} max={max} step={step} value={maxBudget} onChange={handleMaxChange} className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none z-20" name="maxBudget"/>
                  <style>
                    {`
                    input[type="range"]::-webkit-slider-thumb {
                      -webkit-appearance: none;
                      appearance: none;
                      height: 32px;
                      width: 32px;
                      background-color: #3B82F6;
                      border-radius: 50%;
                      border: 1px solid #4C4C4D;
                      cursor: pointer;
                      pointer-events: all;
                      margin-top: -5px;
                      box-shadow: inset 0 0 0 8px #4C4C4D
                    }
                    input[type="range"]::-moz-range-thumb {
                      height: 32px;
                      width: 32px;
                      background-color: #3B82F6;
                      border-radius: 50%;
                      border: 1px solid #4C4C4D;
                      cursor: pointer;
                      pointer-events: all;
                      margin-top: -5px;
                      box-shadow: inset 0 0 0 8px #4C4C4D
                    }
                    `}
                  </style>
                </div>
              </motion.div>

              {/* Message */}
              <motion.div className="flex flex-col gap-5 rounded-lg border border-[#262626] py-6 px-10 bg-[#242424]/50 w-full"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                  <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Your Message</label>
                  <input type="text" name="message" className="font-barlow font-normal text-lg leading-[150%] text-[#656567] focus:outline-none focus:text-white border-b border-[#333333]" placeholder="Type Here" required/>
              </motion.div>

              {/* Submit Button */}
              <motion.div className="flex justify-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{ duration: 0.8 }}>
                <button type="submit" disabled={isLoading} className='px-4 py-2 rounded-lg font-barlow font-medium text-[13px] sm:text-[15px] leading-[150%] tracking-[0%] text-[#f2f2f2] cursor-pointer transition-all duration-300 ease-in-out'
                                style={{
                                    background: 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)',
                                    borderRadius: 0,
                                }}
                                whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                  {isLoading ? "Sending..." : "Send Message"}
                </button>
                {error && <p className="text-red-500 mt-2">{error}</p>}
              </motion.div>

            </form>

            {/* Popup Message */}
            {showPopup && (
              <div className="popup-box">
                <div className="popup-content">
                  <h3>Your message has been sent successfully!</h3>
                  <p>We'll get back to you soon. Thank you for choosing Flux!</p>
                </div>
              </div>
            )}



            {/* Note Message */}
            <div className="mt-6">
                <div className="rounded-lg border border-gray-700/60 bg-gray-50/60 dark:bg-gray-900/60 p-4 sm:p-5 flex gap-3 items-start">
                    {/* Icon */}
                    <svg
                    className="w-6 h-6 text-blue-500 flex-shrink-0 mt-0.5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    aria-hidden="true"
                    >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M13 16h-1v-4h-1m1-4h.01M12 19.5A7.5 7.5 0 1 0 12 4.5a7.5 7.5 0 0 0 0 15z"
                    />
                    </svg>

                    {/* Text */}
                    <div>
                      <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          Please{" "}
                          you can also reach us directly — <span className="font-medium">simply tap the WhatsApp or Email icons</span> floating at the corner of your screen to chat with us <span className="font-medium">instantly or send a direct message.</span>
                      </p>
                    </div>
                </div>
            </div>
          </div>
        </div>


        {/* SECTION 4 — CUSTOM PROJECTS BANNER */}
        <div className="ml-[20px]"
          style={{
            marginTop: 56,
            borderTop: `1px solid ${DIVIDER}`,
            borderBottom: `1px solid ${DIVIDER}`,
            paddingTop: 28,
            paddingBottom: 28,
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div>
              <div style={{ fontSize: 11, letterSpacing: '1.5px', textTransform: 'uppercase', fontFamily: 'Barlow', fontWeight: 700 }}>
                <span style={{ backgroundImage: GRADIENT, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>CUSTOM PROJECTS</span>
              </div>
              <div className="font-barlow font-bold uppercase" style={{ color: '#fff', fontSize: 'clamp(36px, 3.6vw, 40px)', lineHeight: 1.1, marginTop: 14 }}>
                Need Something Beyond the Packages?
              </div>
            </div>

            <div>
              <p className="font-inter" style={{ fontSize: 14, color: BODY_TEXT, lineHeight: 1.8, maxWidth: 620 }}>
                Enterprise software, complex integrations, IT infrastructure, AI systems — every custom project is scoped and quoted individually. Reach out and we'll turn around a detailed proposal within 48 hours.
              </p>

              <a href="https://wa.me/message/VDO2BO6HJHOTC1" className="inline-block mt-6">
                <button
                  style={{
                    borderRadius: 0,
                    background: 'transparent',
                    border: `1px solid transparent`,
                    paddingTop: 16,
                    paddingBottom: 16,
                    paddingLeft: 22,
                    paddingRight: 22,
                    fontFamily: 'Barlow',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: 12,
                    letterSpacing: '2px',
                    color: 'transparent',
                    backgroundImage: GRADIENT,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    cursor: 'pointer',
                  }}
                >
                  Request a Custom Quote
                </button>
              </a>
            </div>
          </div>
        </div>

        {/* SECTION 5 — QUESTIONS BANNER */}
        <div className="ml-[20px] mb-[20px]" style={{ marginTop: 44 }}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="font-barlow font-bold uppercase" style={{ color: '#fff', fontSize: 'clamp(28px, 3.2vw, 32px)', lineHeight: 1.1 }}>
              Questions About a Package?
            </div>

            <div className="flex gap-4">
              <a href="/contact" className="w-1/2">
                <button
                  style={{
                    width: '100%',
                    borderRadius: 0,
                    border: 'none',
                    background: GRADIENT,
                    color: '#fff',
                    paddingTop: 16,
                    paddingBottom: 16,
                    fontFamily: 'Barlow',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: 12,
                    letterSpacing: '2px',
                    cursor: 'pointer',
                  }}
                >
                  Contact Us
                </button>
              </a>

              <a href="mailto:info@fluxcreativetech.com" className="w-1/2">
                <button
                  style={{
                    width: '100%',
                    borderRadius: 0,
                    border: `1px solid transparent`,
                    background: 'transparent',
                    paddingTop: 16,
                    paddingBottom: 16,
                    fontFamily: 'Barlow',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: 12,
                    letterSpacing: '2px',
                    color: 'transparent',
                    backgroundImage: GRADIENT,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    cursor: 'pointer',
                  }}
                >
                  Email Directly
                </button>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}