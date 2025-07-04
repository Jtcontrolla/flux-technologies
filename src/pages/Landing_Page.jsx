import { useEffect } from "react"
import Hero from "../components/Hero"
import About from "../components/About"
import Service from "../components/Service"
import Process from "../components/Process"
import Pricing from "../components/Pricing"
import FAQ from "../components/FAQ"
import Contact from "../components/Contact"
import Clients from '../components/Clients'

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
            <Hero />
            <About />
            <Service />
            <Process />
            <Pricing />
            <FAQ />
            <Contact />
            <Clients />
        </>
    )
}