import React from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from "framer-motion";
import Contact from '../components/Contact';

import Gmail from '../assets/Gmail.png';
import WhatsApp from '../assets/WapImage.jpg';

const Contact_Page = () => {
    const DIVIDER = 'rgba(255,255,255,0.10)';
    const SUBLINE_TEXT = 'rgba(255,255,255,0.60)';
  return (
        <>
        <Helmet>
  <title>Contact Us | Flux Creative Technologies — Let's Build Something Great</title>
  <meta name="description" content="Get in touch with Flux Creative Technologies. Have a project in mind or a question? We're a Lagos-based digital product studio serving African founders and businesses globally. We respond within 24 hours." />
  <meta name="keywords" content="
    contact Flux Creative Technologies,
    hire web designer Lagos,
    hire app developer Nigeria,
    hire UI UX designer Lagos,
    hire software developer Nigeria,
    web design agency contact Lagos,
    digital studio contact Nigeria,
    start a project Lagos,
    work with Flux Creative Tech,
    get a quote web design Nigeria,
    website quote Lagos,
    app development quote Nigeria,
    digital product studio contact Africa,
    tech company contact Lagos,
    hire African developer,
    Nigerian web designer for hire,
    Lagos tech studio contact,
    software company contact Nigeria,
    product design studio Lagos contact,
    startup tech partner Nigeria,
    digital agency Lagos contact,
    African tech agency hire,
    build website Lagos,
    build app Nigeria,
    design digital product Africa
  " />
  <meta property="og:title" content="Contact Flux Creative Technologies | Let's Build Something Great" />
  <meta property="og:description" content="Have a project in mind? Reach out to Flux Creative Technologies. We respond within 24 hours." />
  <meta property="og:url" content="https://fluxcreativetech.com/contact" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Contact | Flux Creative Technologies" />
  <meta name="twitter:description" content="Let's build something great together. We respond within 24 hours." />
  <meta name="twitter:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="robots" content="index, follow" />
  <meta name="author" content="Flux Creative Technologies" />
  <link rel="canonical" href="https://fluxcreativetech.com/contact" />
</Helmet>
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
        </>
  )
}

export default Contact_Page

