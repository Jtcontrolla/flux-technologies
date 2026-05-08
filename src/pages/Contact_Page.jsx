import React from 'react'
import { motion } from "framer-motion";
import Contact from '../components/Contact';
import Gmail from '../assets/Gmail.png';
import WhatsApp from '../assets/WapImage.jpg';

const Contact_Page = () => {
    const DIVIDER = 'rgba(255,255,255,0.10)';
    const SUBLINE_TEXT = 'rgba(255,255,255,0.60)';
  return (
        <div className="border border-[#262626]">
        
            <div className='message-us'>
                <a href="mailto:info@fluxcreativetech.com">
                    <img src={Gmail} alt="Gmail"  className='w-[35px] ' id='Gm'/>
                </a>
                <br />
                <a href="https://wa.me/message/VDO2BO6HJHOTC1" target="_blank" rel="noopener noreferrer">
                <img src={WhatsApp} alt="WhatsApp" className='w-[35px]' id='wap'/>
                </a>  
            </div>

            {/* SECTION 1 — PAGE HEADER */}
            <div className=" mt-[60px] bg-[#191919] px-6 lg:px-[81px] pt-4 lg:pt-[105px] w-full">
                <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                >

                <h1
                    className="font-barlow font-bold uppercase"
                    style={{ marginTop: 18, color: '#fff', lineHeight: 0.9, fontSize: 'clamp(30px, 5vw, 70px)' }}
                >
                    Let's Start a Conversation.
                </h1>

                <p className="font-inter" style={{ marginTop: 18, fontSize: 14, color: SUBLINE_TEXT, maxWidth: 600, lineHeight: 1.8 }}>
                    Whether you're ready to build or just figuring things out, this is the right place to start. Tell us about your project and we'll get back to you within 24 hours.
                </p>

                <div style={{ height: 1, background: DIVIDER, width: '100%', marginTop: 26 }} />
                </motion.div>
            </div>
            <Contact />
        </div>
  )
}

export default Contact_Page
