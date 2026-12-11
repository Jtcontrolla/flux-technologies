import { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import PageHeader from '../components/ui/PageHeader';
import { useScrollReveals } from '../lib/gsap';

const SECTIONS = [
  { id: 'information-we-collect', label: 'Information We Collect' },
  { id: 'how-we-use-information', label: 'How We Use Information' },
  { id: 'cookies', label: 'Cookies and Similar Technologies' },
  { id: 'data-security', label: 'Data Security' },
  { id: 'your-choices', label: 'Your Choices' },
  { id: 'changes', label: 'Changes to This Policy' },
  { id: 'contact-us', label: 'Contact Us' },
];

export default function PrivacyPolicyPage() {
  const ref = useRef(null);
  useScrollReveals(ref);

  return (
    <>
      <Helmet>
        <title>Privacy Policy | Flux Creative Technologies</title>
        <meta name="description" content="Privacy Policy for Flux Creative Technologies." />
        <link rel="canonical" href="https://fluxcreativetech.com/privacy-policy" />
      </Helmet>

      <div ref={ref}>
        <PageHeader
          title="Privacy Policy"
          kicker={`Last updated: ${new Date().toLocaleDateString()}`}
        />

        <div className="shell pb-[var(--section)] grid gap-12 lg:grid-cols-12">
          <nav aria-label="Policy sections" className="lg:col-span-4">
            <ol className="lg:sticky lg:top-[calc(var(--nav-h)+40px)] list-none m-0 p-0 border-t border-[var(--line)]">
              {SECTIONS.map((s, i) => (
                <li key={s.id} className="border-b border-[var(--line)]">
                  <a href={`#${s.id}`} className="group flex items-center gap-4 py-3.5 text-[0.92rem] text-[var(--fg-2)] hover:text-[var(--fg)] transition-colors">
                    <span className="t-meta w-6">{String(i + 1).padStart(2, '0')}</span>
                    {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <article className="lg:col-span-8 prose-flux max-w-[70ch]">
            <p className="text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.45] text-[var(--fg)] font-[550]">
              This Privacy Policy explains how Flux Creative Technologies LTD collects, uses, and protects
              information when you visit our website or contact us.
            </p>

            <h2 id="information-we-collect">Information We Collect</h2>
            <ul>
              <li>Contact information you provide (e.g., name, email, phone number).</li>
              <li>Usage data (e.g., pages viewed, time spent on the site), where applicable.</li>
            </ul>

            <h2 id="how-we-use-information">How We Use Information</h2>
            <ul>
              <li>To respond to inquiries and provide services.</li>
              <li>To improve our website and user experience.</li>
              <li>To communicate with you about updates and offerings, if applicable.</li>
            </ul>

            <h2 id="cookies">Cookies and Similar Technologies</h2>
            <p>
              We may use cookies or similar technologies to enhance site performance and understand how the site
              is used. You can manage cookie preferences through your browser settings.
            </p>

            <h2 id="data-security">Data Security</h2>
            <p>
              We take reasonable technical and organizational measures designed to protect information.
              However, no method of transmission over the internet or electronic storage is 100% secure.
            </p>

            <h2 id="your-choices">Your Choices</h2>
            <p>
              You can request access, correction, or deletion of your information by contacting us using the
              details listed on our website.
            </p>

            <h2 id="changes">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The updated version will be posted on this page
              with a revised “Last updated” date.
            </p>

            <h2 id="contact-us">Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, contact us at{' '}
              <a href="mailto:info@fluxtechnologies.com">info@fluxtechnologies.com</a>
              .
            </p>
          </article>
        </div>
      </div>
    </>
  );
}
