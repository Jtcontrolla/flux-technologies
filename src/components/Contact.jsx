import { useState, useRef, useEffect } from "react";
import emailjs from '@emailjs/browser';
import { motion } from "framer-motion";
import Squares from '../assets/Squares.png';
import ContactImage from '../assets/contact-image.png'
import Logo from '../assets/flux_small_logo.svg';
import Tick from '../assets/Tick.svg'

export default function Contact () {
    // EmailJS
    const form = useRef();
    const [isloading, setIsLoading] = useState(false);
    const [showPopup, setShowPopup] = useState(false);
    const [error, setError] = useState(null);
    

    const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    

    emailjs
      .sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,     // replace with your EmailJS Service ID
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,   // replace with your EmailJS Template ID
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY       // replace with your EmailJS Public Key/User ID
      )
      .then(
        (result) => {
          console.log(result.text);
          setIsLoading(false);
          setShowPopup(true);
          form.current.reset(); // Reset form after sending

          setTimeout(() => setShowPopup(false), 3000); // Clear status message after 5 seconds
        },
        (error) => {
          console.log(error.text);
          setError("Failed to send message. Please try again.");
          setIsLoading(false);
        }
      )
    }

    // end of EmailJS

    // Currency Selector
    const [currency, setCurrency] = useState('USD');
    const [prevCurrency, setPrevCurrency] = useState('USD');
    const currencySymbols = { USD: '$', NGN: '₦', EUR: '€', GBP: '£' };

    // Currency conversion rates
    const exchangeRates = {
        USD: 1,
        NGN: 1440,
        EUR: 0.92,
        GBP: 0.80
    }

    // Convert budget when currency changes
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

    // Budget Range Slider

    const [minBudget, setMinBudget] = useState(300);
    const [maxBudget, setMaxBudget] = useState(3000);
    const min = 0;
    const currencyMax = {
        USD: 5000,
        NGN: 8000000,
        EUR: 5000,
        GBP: 4000
    };
    const max = currencyMax[currency];
    const step = 100;

    const handleMinChange = (e) => {
        const val = Math.min(Number(e.target.value), maxBudget - step);
        setMinBudget(val);
    };

    const handleMaxChange = (e) => {
        const val = Math.max(Number(e.target.value), minBudget + step);
        setMaxBudget(val);
    };

    return (
        <section id="contact" className="bg-[#191919] px-6 lg:px-[81px]">
            <div className="border border-[#262626]">
                <div
                    className="relative flex flex-col justify-center items-center lg:px-[350px] py-[300px] gap-3.5"
                    style={{
                        backgroundImage: `url(${Squares}), url(${ContactImage})`,
                        backgroundRepeat: 'repeat, no-repeat',
                        backgroundPosition: 'top left, center',
                        backgroundSize: '32px, cover',
                        backgroundAttachment: 'fixed, fixed',
                        backgroundBlendMode: 'normal',
                        opacity: 1,
                    }}>
                    <div className="absolute inset-0 bg-black/40 z-0" />
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{ duration: 0.8 }}
                        className="absolute z-10 flex flex-col items-center text-center w-full max-w-[900px] p-3.5">
                        <img src={Logo} alt="Flux Logo" />
                        <h2 className='font-barlow font-semibold text-3xl lg:text-5xl leading-[100%] text-white mt-[50px]'>
                            Thank you for your interest in Flux Creative Technologies.
                        </h2>
                        <p className='font-barlow font-normal text-[14px] lg:text-[20px] leading-6 -tracking-[0.6%] text-[#E6E6E6] mt-3.5'>
                            We would love to hear from you and discuss how we can help bring your digital ideas to life. Here are the different ways you can get in touch with us.
                        </p>
                        <div onClick={() => window.scrollBy({ top: 350, behavior: 'smooth' })}>
                            <motion.button className='bg-[#3B82F6] border-[1.12px] border-[#3B82F6] rounded-[15px] px-[34px] py-[18px] mt-[50px]
                                    font-archivo font-medium text-lg leading-[150%] text-[#1A1A1A] cursor-pointer transition-all
                                    ease-in-out duration-100'
                                    whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                Start Project
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
                <div className="lg:px-[134px]">
                    <div className="lg:p-20 p-1.5 border border-[#262626]">
                        <form action="" ref={form} onSubmit={ handleSubmit } className="flex flex-col gap-y-10">
                            <motion.div 
                                className="flex flex-col lg:flex-row justify-evenly gap-10"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8 }}>
                                <div className="flex flex-col gap-5 rounded-lg border border-[#262626] py-6 px-10 bg-[#242424]/50 w-full">
                                    <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Full Name</label>
                                    <input type="text" className="font-barlow font-normal text-lg leading-[150%] text-[#656567] 
                                            focus:outline-none focus:text-white border-b border-[#333333]" placeholder="Type Here" name="full_name" required/>
                                </div>
                                <div className="flex flex-col gap-5 rounded-lg border border-[#262626] py-6 px-10 bg-[#242424]/50 w-full">
                                    <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Email</label>
                                    <input type="email" className="font-barlow font-normal text-lg leading-[150%] text-[#656567] 
                                            focus:outline-none focus:text-white border-b border-[#333333]" placeholder="Type Here" name="from_email" required/>
                                </div>
                            </motion.div>
                            <motion.div 
                                className="flex flex-col gap-10 rounded-xl border border-[#262626] p-10 bg-[#242424]/50 w-full"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8 }}>
                                <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Why are you contacting us?</label>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-6 gap-x-2.5">
                                    {[
                                        { id: 'service1', label: 'Web Design & Development', value: 'Web', name: 'reason_contact' },
                                        { id: 'service2', label: 'Collaboration', value: 'Collaboration', name: 'reason_contact' },
                                        { id: 'service3', label: 'Mobile App Design & Development', value: 'Mobile', name: 'reason_contact' },
                                         { id: 'service4', label: 'Project Management', value: 'Project', name: 'reason_contact' },
                                          { id: 'service5', label: 'Tech Consulting', value: 'Tech', name: 'reason_contact' },
                                        { id: 'service6', label: 'Others', value: 'Others', name: 'reason_contact' },
                                    ].map((item) => (
                                        <div key={item.id} className="flex items-center gap-2.5">
                                            <input
                                                type="checkbox"
                                                id={item.id}
                                                name="reason_contact"
                                                value={item.value}
                                                className="hidden"  required/>
                                            <label
                                                htmlFor={item.id}
                                                className="flex items-center gap-2.5 cursor-pointer text-white font-barlow text-lg leading-[150%]">
                                                {/* Custom Checkbox */}
                                                <span className="custom-checkbox">
                                                    <img src={Tick} alt="Tick" />
                                                </span>
                                                {item.label}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                            <motion.div 
                                className="flex flex-col gap-10 rounded-xl border border-[#262626] p-10 pb-[65px] bg-[#242424]/50 w-full"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8 }}>
                                <div className="flex flex-col gap-3.5">
                                    <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Your Budget</label>
                                    
                                    <select
                                        value={currency}
                                        onChange={(e) => setCurrency(e.target.value)}
                                        className="bg-[#242424] border border-[#3B82F6] text-white rounded-md px-3 py-2 text-[16px] font-barlow">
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
                                    {/* Background Track */}
                                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#333333] rounded transform -translate-y-1/2 z-0" />
                                    {/* Active Range */}
                                    <div 
                                        className="absolute h-1 bg-[#3B82F6] rounded z-10"
                                        style={{
                                            left: `${(minBudget / max) * 100}%`,
                                            right: `${100 - (maxBudget / max) * 100}%`,
                                            top: '50%',
                                            transform: 'translateY(-50%)',
                                        }}/>
                                    {/* Floating Min Label */}
                                    <span 
                                        className="absolute text-white text-[16px] font-inter font-medium mt-4 transform -translate-x-1/2"
                                        style={{ left: `${(minBudget / max) * 100}%` }}>
                                        {currencySymbols[currency]}{minBudget.toLocaleString()}
                                    </span>
                                    {/* Floating Max Label */}
                                    <span 
                                        className="absolute text-white text-[16px] font-inter font-medium mt-4 transform -translate-x-1/2"
                                        style={{ left: `${(maxBudget / max) * 100}%` }}>
                                        {currencySymbols[currency]}{maxBudget.toLocaleString()}
                                    </span>
                                    {/* Range inputs */}
                                    <input 
                                        type="range"
                                        min={min}
                                        max={max}
                                        step={step}
                                        value={minBudget}
                                        onChange={handleMinChange}
                                        className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none z-20" 
                                        name="budget"
                                         required/>
                                    <input 
                                        type="range"
                                        min={min}
                                        max={max}
                                        step={step}
                                        value={maxBudget}
                                        onChange={handleMaxChange}
                                        className="absolute w-full h-1 appearance-none bg-transparent pointer-events-none z-20"
                                        name="budget" required/>

                                    {/* Thumb Style */}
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
                            <motion.div 
                                className="flex flex-col gap-5 rounded-lg border border-[#262626] py-6 px-10 bg-[#242424]/50 w-full"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8 }}>
                                    <label className="font-barlow font-medium text-[22px] leading-[150%] text-white">Your Message</label>
                                    <input type="text" className="font-barlow font-normal text-lg leading-[150%] text-[#656567] 
                                            focus:outline-none focus:text-white border-b border-[#333333]" placeholder="Type Here" name="message" required/>
                            </motion.div>
                            <motion.div 
                                className="flex justify-center"
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, amount: 0.3 }}
                                transition={{ duration: 0.8 }}>
                                <a href="" type="submit" disabled={isloading} >
                                    <motion.button
                                        className="rounded-lg py-[18px] px-11 bg-[#3B82F6] font-barlow font-medium text-lg leading-[150%] 
                                        text-[#1A1A1A] cursor-pointer"
                                        whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                                           {isloading ? "sending..." : "Send Message"}
                                    </motion.button>
                                </a>

                                {error && <p className="text-red-500 mt-2">{error}</p>}
                            </motion.div>
                        </form>
                        
                        {/* Popup Message */}
                        {showPopup && (
                            <div className="popup-box">
                                <div className="popup-content">
                                    <h3>
                                        Your message has been sent successfully!
                                    </h3>
                                    <p>We'll get back to you soon. Thank you for choosing Flux!</p>
                                </div>
                            </div>
                        )}
                        
                    </div>
                </div>
            </div>
        </section>
    )

}