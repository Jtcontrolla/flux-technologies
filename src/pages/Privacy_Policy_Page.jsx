import { Helmet } from 'react-helmet-async';

export default function PrivacyPolicyPage() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Flux Creative Technologies</title>
        <meta name="description" content="Privacy Policy for Flux Creative Technologies." />
      </Helmet>

      <main className="px-6 lg:px-[81px] py-[60px] bg-[#0f0f0f] min-h-[60vh]">
        <div className="max-w-[900px] mx-auto">
          <h1 className="font-barlow font-semibold text-[28px] leading-[130%] text-[#E6E6E6] mb-6">
            Privacy Policy
          </h1>

          <div className="prose prose-invert max-w-none text-[#E6E6E6]">
            <p className="text-[#E6E6E6]">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <p>
              This Privacy Policy explains how Flux Creative Technologies LTD collects, uses, and protects
              information when you visit our website or contact us.
            </p>

            <h2>Information We Collect</h2>
            <ul>
              <li>Contact information you provide (e.g., name, email, phone number).</li>
              <li>Usage data (e.g., pages viewed, time spent on the site), where applicable.</li>
            </ul>

            <h2>How We Use Information</h2>
            <ul>
              <li>To respond to inquiries and provide services.</li>
              <li>To improve our website and user experience.</li>
              <li>To communicate with you about updates and offerings, if applicable.</li>
            </ul>

            <h2>Cookies and Similar Technologies</h2>
            <p>
              We may use cookies or similar technologies to enhance site performance and understand how the site
              is used. You can manage cookie preferences through your browser settings.
            </p>

            <h2>Data Security</h2>
            <p>
              We take reasonable technical and organizational measures designed to protect information.
              However, no method of transmission over the internet or electronic storage is 100% secure.
            </p>

            <h2>Your Choices</h2>
            <p>
              You can request access, correction, or deletion of your information by contacting us using the
              details listed on our website.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. The updated version will be posted on this page
              with a revised “Last updated” date.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, contact us at{' '}
              <a className="text-[#3B82F6] hover:underline" href="mailto:info@fluxtechnologies.com">
                info@fluxtechnologies.com
              </a>
              .
            </p>
          </div>
        </div>
      </main>
    </>
  );
}

