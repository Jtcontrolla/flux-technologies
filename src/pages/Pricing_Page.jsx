import React from 'react'
import { Helmet } from 'react-helmet-async'
import Pricing from '../components/Pricing'
import Gmail from '../assets/Gmail.png';

import WhatsApp from '../assets/WapImage.jpg';

const Pricing_Page = () => {
  return (
    <>
      <Helmet>
  <title>Pricing | Flux Creative Technologies — Transparent Packages & Custom Quotes</title>
  <meta name="description" content="Flux Creative Technologies offers clear, straightforward pricing for websites, mobile apps, and digital products. Fixed packages for standard projects. Custom quotes for complex requirements. Based in Lagos, serving clients across Africa and beyond." />
  <meta name="keywords" content="
    Flux Creative Technologies pricing,
    web design pricing Lagos,
    website development cost Nigeria,
    mobile app development cost Lagos,
    UI UX design pricing Nigeria,
    affordable web design Lagos,
    cheap website development Nigeria,
    website packages Lagos,
    app development packages Nigeria,
    digital product pricing Africa,
    basic website package Lagos,
    business website package Nigeria,
    e-commerce website cost Lagos,
    mobile app cost Nigeria,
    enterprise app pricing Africa,
    custom software quote Nigeria,
    tech consulting pricing Lagos,
    affordable digital agency Nigeria,
    website price Nigeria,
    how much does a website cost Nigeria,
    how much does an app cost Nigeria,
    startup website package Africa,
    small business website Lagos,
    professional website Nigeria,
    web development rates Nigeria
  " />
  <meta property="og:title" content="Pricing | Flux Creative Technologies" />
  <meta property="og:description" content="Straightforward packages for standard projects. Custom quotes for complex requirements. Great products shouldn't break the bank." />
  <meta property="og:url" content="https://fluxcreativetech.com/pricing" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Pricing | Flux Creative Technologies" />
  <meta name="twitter:description" content="Clear pricing. No surprises. Built around your budget." />
  <meta name="twitter:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="robots" content="index, follow" />
  <meta name="author" content="Flux Creative Technologies" />
  <link rel="canonical" href="https://fluxcreativetech.com/pricing" />
</Helmet>
      <div>
        <div className='message-us'>

            <a href="mailto:info@fluxcreativetech.com">
                <img src={Gmail} alt="Gmail"  className='w-[35px] ' id='Gm'/>
            </a>
            <br />
            <a href="https://wa.me/message/VDO2BO6HJHOTC1" target="_blank" rel="noopener noreferrer">
            <img src={WhatsApp} alt="WhatsApp" className='w-[35px]' id='wap'/>
            </a>  
      </div>
      <Pricing />
    </div>
    </>
  )
}


export default Pricing_Page

