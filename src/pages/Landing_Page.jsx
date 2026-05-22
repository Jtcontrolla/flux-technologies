import { useEffect } from "react"
import { Helmet } from 'react-helmet-async'
import Hero from "../components/Hero"
import About from "../components/About"
import Service from "../components/Service"
import Process from "../components/Process"
import FAQ from "../components/FAQ"
import Review from "../components/Review"
import Contact from "../components/Contact"
import Clients from '../components/Clients'
import CTA from "../components/CTA"


export default function LandingPage() {

    useEffect(() => {

        const hash = window.location.hash;
        if (hash) {
            const target = document.querySelector(hash);
            if (target) {
                setTimeout(() => {
                    target.scrollIntoView({ behavior: 'smooth', block: "start" })
                }, 100)
            }
        }
    }, [])
    return (
        <>
            <Helmet>
  <title>Flux Creative Technologies | Built in Africa. Built for the World.</title>
  <meta name="description" content="Flux Creative Technologies is a digital product studio based in Lagos, Nigeria. We design and build world-class websites, mobile apps, and digital products for African founders and businesses competing on the global stage." />
  <meta name="keywords" content="
    Flux Creative Technologies,
    Flux Creative Tech,
    fluxcreativetech,
    digital product studio Lagos,
    web design Lagos,
    web development Lagos,
    UI UX design Lagos,
    UI UX design Nigeria,
    app development Lagos,
    mobile app development Nigeria,
    product design Nigeria,
    software development Lagos,
    tech agency Lagos,
    digital agency Nigeria,
    African tech studio,
    African digital agency,
    website design Nigeria,
    startup design agency Africa,
    design studio Lagos,
    best web design company Nigeria,
    web development company Lagos Nigeria,
    mobile app developer Lagos,
    React developer Nigeria,
    frontend developer Lagos,
    full stack development Nigeria,
    brand identity design Lagos,
    UX design Africa,
    digital transformation Nigeria,
    tech company Lagos,
    software company Nigeria,
    African founders,
    Nigerian startups,
    digital products Africa,
    Flux Campus,
    flux technologies
  " />
  <meta property="og:title" content="Flux Creative Technologies | Built in Africa. Built for the World." />
  <meta property="og:description" content="We design and build digital products that help African founders and businesses compete — and win — globally." />
  <meta property="og:url" content="https://fluxcreativetech.com" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta property="og:site_name" content="Flux Creative Technologies" />
  <meta property="og:locale" content="en_NG" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Flux Creative Technologies | Built in Africa. Built for the World." />
  <meta name="twitter:description" content="We design and build digital products that help African founders and businesses compete globally." />
  <meta name="twitter:image" content="https://fluxcreativetech.com/social-preview.png" />
  <meta name="robots" content="index, follow" />
  <meta name="author" content="Flux Creative Technologies" />
  <meta name="geo.region" content="NG-LA" />
  <meta name="geo.placename" content="Lagos, Nigeria" />
  <link rel="canonical" href="https://fluxcreativetech.com" />
</Helmet>
            <Hero />

            <About />
            <Service />
            <Process />
            <FAQ />
            <Review />
            <CTA />
            <Contact />
            <Clients />
        </>
    )
}