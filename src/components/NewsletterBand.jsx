import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from './ui/Icons';

export default function NewsletterBand() {
  const [email, setEmail] = useState('');
  const [agree, setAgree] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    console.log({ email, agree });
  };

  return (
    <section className="py-[clamp(64px,8vw,112px)] border-b border-[var(--line)]" aria-labelledby="newsletter-title">
      <div className="grid gap-10 lg:grid-cols-12 items-end">
        <div className="lg:col-span-6">
          <p className="t-meta">Newsletter</p>
          <h2 id="newsletter-title" className="t-h2 mt-3 text-[clamp(1.9rem,3.4vw,3rem)] max-w-[16ch]">Subscribe For The Exclusive Updates</h2>
        </div>

        <form className="lg:col-span-5 lg:col-start-8" onSubmit={onSubmit}>
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <div className="field-wrap flex items-end gap-4">
            <input
              id="newsletter-email"
              className="field flex-1"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              autoComplete="email"
              required
            />
            <button className="group shrink-0 flex items-center gap-2 pb-3.5 font-[700] text-[var(--fg)] hover:text-[var(--brand-text)] transition-colors" type="submit" aria-label="Subscribe">
              <span>Subscribe</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="relative mt-5">
            <input id="newsletter-agree" type="checkbox" className="chip-input" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
            <label htmlFor="newsletter-agree" className="flex items-center gap-3 cursor-pointer t-sm text-[var(--fg-3)]">
              <span className="chip-box"><Check /></span>
              <span>
                I agree to the{' '}
                <Link to="/privacy-policy" className="underline underline-offset-4 hover:text-[var(--fg)]">Privacy Policy</Link>
              </span>
            </label>
          </div>
        </form>
      </div>
    </section>
  );
}
