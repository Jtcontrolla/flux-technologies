import React from 'react'
import Pricing from '../components/Pricing'
import Gmail from '../assets/Gmail.png';
import WhatsApp from '../assets/WapImage.jpg';

const Pricing_Page = () => {
  return (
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
  )
}

export default Pricing_Page
