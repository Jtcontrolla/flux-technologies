import React from 'react'
import { Helmet } from 'react-helmet-async'
import Contact from '../components/Contact';
import PageHeader from '../components/ui/PageHeader';
import FloatingContact from '../components/ui/FloatingContact';

const Contact_Page = () => {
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
      <FloatingContact />
      <PageHeader
        title="Let's Start a Conversation."
        intro="Whether you're ready to build or just figuring things out, this is the right place to start. Tell us about your project and we'll get back to you within 24 hours."
      />
      <Contact />
    </>
  )
}

export default Contact_Page
