import React, { useRef } from 'react'
import ContactImage from '../assets/optimized/contact-image.webp'
import Button from './ui/Button'
import { gsap, useGsap, useScrollReveals, MOTION_OK } from '../lib/gsap'

const CTA = () => {
  const ref = useRef(null)
  useScrollReveals(ref)

  useGsap((_, mm) => {
    mm.add(MOTION_OK, () => {
      gsap.fromTo(ref.current.querySelectorAll('[data-cta-bar]'), { xPercent: (i) => (i % 2 ? 40 : -40) }, {
        xPercent: (i) => (i % 2 ? -20 : 20),
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
  }, ref)

  const toContact = () => {
    const el = document.querySelector('#contact')
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    else window.scrollBy({ top: 350, behavior: 'smooth' })
  }

  return (
    <section id="cta" ref={ref} className="relative overflow-hidden bg-[#070A14] text-white" aria-labelledby="cta-title">
      <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: `url(${ContactImage})` }} />
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,rgba(27,68,217,0.45),transparent_60%)]" />
      <div aria-hidden="true" className="absolute inset-x-0 top-[14%] flex flex-col gap-4 opacity-90">
        <span data-cta-bar className="bar w-[70vw] ml-[-6vw]" style={{ '--bar-h': 'clamp(14px,2vw,28px)' }} />
        <span data-cta-bar className="bar w-[46vw] ml-[40vw] opacity-60" style={{ '--bar-h': 'clamp(14px,2vw,28px)' }} />
      </div>
      <div className="shell relative py-[clamp(140px,20vw,280px)]">
        <h2 id="cta-title" data-split className="font-[800] leading-[0.88] tracking-[-0.04em] text-[clamp(3rem,9vw,9rem)] max-w-[11ch]" style={{ fontVariationSettings: "'wdth' 120" }}>
          Let's Build Something Great.
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-12 items-end">
          <p data-reveal className="md:col-span-6 text-[length:var(--fs-lead)] leading-[1.5] text-white/80 max-w-[48ch]">
            Have a project in mind? A question? Or just want to know if we're the right fit? Reach out, we respond within 24 hours.
          </p>
          <div data-reveal className="md:col-span-6 md:justify-self-end">
            <Button onClick={toContact} variant="light">Start Project</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
