import { useState, useRef, useEffect } from "react";
import Button from './ui/Button';
import { Check } from './ui/Icons';
import { useScrollReveals } from '../lib/gsap';

export default function Contact () {
  const form = useRef();
  const sectionRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState(null);
  useScrollReveals(sectionRef);

  // Budget & Currency
  const [currency, setCurrency] = useState('USD');
  const [prevCurrency, setPrevCurrency] = useState('USD');
  const [minBudget, setMinBudget] = useState(300);
  const [maxBudget, setMaxBudget] = useState(3000);
  const currencySymbols = { USD: '$', NGN: '₦', EUR: '€', GBP: '£' };
  const exchangeRates = { USD: 1, NGN: 1440, EUR: 0.92, GBP: 0.80 };
  const currencyMax = { USD: 5000, NGN: 8000000, EUR: 5000, GBP: 4000 };
  const min = 0;
  const step = 100;
  const max = currencyMax[currency];

  // Currency conversion effect
  useEffect(() => {
    if (currency !== prevCurrency) {
      const fromRate = exchangeRates[prevCurrency];
      const toRate = exchangeRates[currency];
      const conversionFactor = toRate / fromRate;

      setMinBudget(prev => Math.round(prev * conversionFactor));
      setMaxBudget(prev => Math.round(prev * conversionFactor));
      setPrevCurrency(currency);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency]);

  const handleMinChange = (e) => {
    const val = Math.min(Number(e.target.value), maxBudget - step);
    setMinBudget(val);
  };

  const handleMaxChange = (e) => {
    const val = Math.max(Number(e.target.value), minBudget + step);
    setMaxBudget(val);
  };

  // Submit function using Resend backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Collect selected reasons
      const selectedReasons = Array.from(
        form.current.querySelectorAll('input[name="reason_contact"]:checked')
      ).map(input => input.value);

      const formData = {
        full_name: form.current.full_name.value,
        from_email: form.current.from_email.value,
        reason_contact: selectedReasons,
        currency,
        minBudget,
        maxBudget,
        message: form.current.message.value,
      };

      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (result.success) {
        setShowPopup(true);
        form.current.reset();
        setTimeout(() => setShowPopup(false), 3000);
      } else {
        setError("Failed to send message. Please try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const minPct = (minBudget / max) * 100;
  const maxPct = (maxBudget / max) * 100;

  return (
    <section id="contact" ref={sectionRef} className="section" aria-labelledby="contact-form-title">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left rail */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+40px)]">
              <h2 id="contact-form-title" className="sr-only">Contact form</h2>
              {/* Note Message */}
              <div data-reveal className="border-l-2 border-[var(--brand)] pl-6">
                <p className="t-sm">
                  Please{" "}
                  you can also reach us directly — <span className="font-[600] text-[var(--fg)]">simply tap the WhatsApp or Email icons</span> floating at the corner of your screen to chat with us <span className="font-[600] text-[var(--fg)]">instantly or send a direct message.</span>
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form ref={form} onSubmit={handleSubmit} className="lg:col-span-8 flex flex-col gap-14" aria-describedby={error ? 'contact-error' : undefined}>

            {/* Full Name & Email */}
            <div data-reveal className="grid gap-10 md:grid-cols-2">
              <div>
                <label htmlFor="full_name" className="field-label">Full Name</label>
                <div className="field-wrap">
                  <input id="full_name" type="text" name="full_name" className="field" placeholder="Type Here" autoComplete="name" required />
                </div>
              </div>
              <div>
                <label htmlFor="from_email" className="field-label">Email</label>
                <div className="field-wrap">
                  <input id="from_email" type="email" name="from_email" className="field" placeholder="Type Here" autoComplete="email" required />
                </div>
              </div>
            </div>

            {/* Reason for Contact */}
            <fieldset data-reveal className="m-0 p-0 border-0">
              <legend className="field-label">Why are you contacting us?</legend>
              <div data-reveal-group className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                {[
                  { id: 'service1', label: 'Web Design & Development', value: 'Web' },
                  { id: 'service2', label: 'Collaboration', value: 'Collaboration' },
                  { id: 'service3', label: 'Mobile App Design & Development', value: 'Mobile' },
                  { id: 'service4', label: 'Project Management', value: 'Project' },
                  { id: 'service5', label: 'Tech Consulting', value: 'Tech' },
                  { id: 'service6', label: 'Others', value: 'Others' },
                ].map((item) => (
                  <div key={item.id} className="relative">
                    <input type="checkbox" id={item.id} name="reason_contact" value={item.value} className="chip-input" />
                    <label htmlFor={item.id} className="chip">
                      <span className="chip-box"><Check /></span>
                      {item.label}
                    </label>
                  </div>
                ))}
              </div>
            </fieldset>

            {/* Budget & Currency */}
            <fieldset data-reveal className="m-0 p-0 border-0 min-w-0">
              <legend className="field-label">Your Budget</legend>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <p className="t-sm m-0" id="budget-help">Slide to indicate your budget range</p>
                <label className="sr-only" htmlFor="currency">Currency</label>
                <select id="currency" value={currency} onChange={(e) => setCurrency(e.target.value)} className="field-select">
                  <option value="USD">USD ($)</option>
                  <option value="NGN">NGN (₦)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                </select>
              </div>

              <div className="mt-8 flex items-baseline gap-3 text-[clamp(1.6rem,3vw,2.5rem)] font-[750] tracking-[-0.02em] text-[var(--fg)] tabular-nums" style={{ fontVariationSettings: "'wdth' 115" }} aria-live="polite">
                <span>{currencySymbols[currency]}{minBudget.toLocaleString()}</span>
                <span aria-hidden="true" className="bar w-8 self-center" style={{ '--bar-h': '6px' }} />
                <span>{currencySymbols[currency]}{maxBudget.toLocaleString()}</span>
              </div>

              <div className="relative w-full h-10 mt-4">
                <div className="absolute top-1/2 left-0 right-0 h-1 bg-[var(--line-2)] -translate-y-1/2" />
                <div className="absolute top-1/2 h-1 bg-[var(--brand)] -translate-y-1/2" style={{ left: `${minPct}%`, right: `${100 - maxPct}%` }} />
                <input type="range" min={min} max={max} step={step} value={minBudget} onChange={handleMinChange} className="range" name="minBudget" aria-label="Minimum budget" aria-describedby="budget-help" aria-valuetext={`${currencySymbols[currency]}${minBudget.toLocaleString()}`} />
                <input type="range" min={min} max={max} step={step} value={maxBudget} onChange={handleMaxChange} className="range" name="maxBudget" aria-label="Maximum budget" aria-describedby="budget-help" aria-valuetext={`${currencySymbols[currency]}${maxBudget.toLocaleString()}`} />
              </div>
              <div className="flex justify-between t-meta mt-1" aria-hidden="true">
                <span>{currencySymbols[currency]}{min}</span>
                <span>{currencySymbols[currency]}{max.toLocaleString()}</span>
              </div>
            </fieldset>

            {/* Message */}
            <div data-reveal>
              <label htmlFor="message" className="field-label">Your Message</label>
              <div className="field-wrap">
                <textarea id="message" name="message" rows={3} className="field" placeholder="Type Here" required />
              </div>
            </div>

            {/* Submit Button */}
            <div data-reveal className="flex flex-wrap items-center gap-6">
              <Button type="submit" disabled={isLoading} aria-busy={isLoading} magnetic={!isLoading}>
                {isLoading ? "Sending..." : "Send Message"}
              </Button>
              {error && <p id="contact-error" role="alert" className="m-0 font-[600] text-[#E5484D]">{error}</p>}
            </div>
          </form>
        </div>

        {/* Popup Message */}
        {showPopup && (
          <div className="fixed inset-0 z-[1000] grid place-items-center bg-black/60 backdrop-blur-sm px-6" role="alertdialog" aria-live="assertive" aria-labelledby="sent-title">
            <div className="relative max-w-[520px] w-full bg-[var(--bg-2)] border border-[var(--line)] p-10 cut-corner animate-[popIn_.6s_cubic-bezier(.16,1,.3,1)]">
              <span aria-hidden="true" className="block bar w-16 mb-8" style={{ '--bar-h': '12px' }} />
              <h3 id="sent-title" className="t-h3">Your message has been sent successfully!</h3>
              <p className="t-body mt-3">We'll get back to you soon. Thank you for choosing Flux!</p>
            </div>
          </div>
        )}

        {/* SECTION 4 — CUSTOM PROJECTS BANNER */}
        <div data-reveal className="mt-[clamp(96px,12vw,160px)] grid gap-10 lg:grid-cols-12 border-t border-[var(--line-2)] pt-12">
          <div className="lg:col-span-6">
            <p className="t-meta t-brand font-[700]">CUSTOM PROJECTS</p>
            <h3 className="t-h2 mt-4 text-[clamp(1.9rem,3.6vw,3.25rem)] uppercase" style={{ '--wdth': 112 }}>
              Need Something Beyond the Packages?
            </h3>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end">
            <p className="t-body">
              Enterprise software, complex integrations, IT infrastructure, AI systems — every custom project is scoped and quoted individually. Reach out and we'll turn around a detailed proposal within 48 hours.
            </p>
            <a href="https://wa.me/message/VDO2BO6HJHOTC1" className="link-u mt-8 w-fit uppercase tracking-[0.08em] text-[length:var(--fs-sm)] t-brand">
              Request a Custom Quote
            </a>
          </div>
        </div>

        {/* SECTION 5 — QUESTIONS BANNER */}
        <div data-reveal className="mt-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8 border-t border-[var(--line)] pt-10">
          <h3 className="t-h3 uppercase" style={{ fontVariationSettings: "'wdth' 112" }}>Questions About a Package?</h3>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" arrow={false}>Contact Us</Button>
            <Button href="mailto:info@fluxcreativetech.com" variant="ghost" arrow={false}>Email Directly</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
