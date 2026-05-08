import React from 'react'
import { motion } from "framer-motion";
import Squares from '../assets/Squares.png';
import ContactImage from '../assets/contact-image.png'

const CTA = () => {
  return (
    <section id="cta" className="bg-[#191919] px-6 lg:px-[81px]">
        <div className="border border-[#262626]">
            {/* Hero Section */}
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
                <h2 className='font-barlow font-semibold text-[20px] lg:text-[24px] leading-[100%] text-white mt-[50px]'>
                Let's Build Something Great.
                </h2>
                <p className='font-barlow font-normal text-[16px] lg:text-[20px] leading-6 -tracking-[0.6%] text-[#E6E6E6] mt-3.5'>
                Have a project in mind? A question? Or just want to know if we're the right fit? Reach out, we respond within 24 hours.
                </p>
                <div onClick={() => window.scrollBy({ top: 350, behavior: 'smooth' })}>
                <motion.button className='px-4 py-2 mt-[40px] rounded-lg font-barlow font-medium text-[13px] sm:text-[15px] leading-[150%] tracking-[0%] text-[#f2f2f2] cursor-pointer transition-all duration-300 ease-in-out'
                    style={{
                        background: 'linear-gradient(90deg, #3B82F6 0%, #9B59FF 45%, #FF6FD8 100%)',
                        borderRadius: 0,
                    }}
                    whileHover={{ boxShadow: '0 0 8px #3B82F6' }}>
                    Start Project
                </motion.button>
                </div>
            </motion.div>
            </div>
        </div>
    </section>
  )
}

export default CTA
