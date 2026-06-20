import { LegalPageLayout } from '../components/LegalPageLayout';
import { SEO } from '../components/SEO';

export function PrivacyPolicyPage() {
  return (
    <>
    <SEO
      title="Privacy Policy"
      description="Read the Privacy Policy for HealwithDrFaryal — how we collect, use, and protect your information when you book a session or contact us."
      path="/privacy-policy"
    />
    <LegalPageLayout title="Privacy Policy" lastUpdated="June 15, 2026">
      <p>
        At HealwithDrFaryal, we honor the trust you place in us. This Privacy Policy explains what
        information we collect when you visit our website or book a session, how we use it, and
        the choices you have regarding your information.
      </p>

      <h2>Information We Collect</h2>
      <p>When you reach out through our contact form, we may collect:</p>
      <ul>
        <li>Your name, email address, and phone number</li>
        <li>The service you're interested in</li>
        <li>Any message or details you choose to share with us</li>
      </ul>
      <p>
        We do not collect payment information through this website, and we do not use tracking
        cookies or third-party advertising trackers.
      </p>

      <h2>How We Use Your Information</h2>
      <p>The information you share is used only to:</p>
      <ul>
        <li>Respond to your inquiry and schedule consultations or sessions</li>
        <li>Communicate with you about your booking</li>
        <li>Improve the support and guidance we offer</li>
      </ul>
      <p>We never sell, rent, or trade your personal information to third parties.</p>

      <h2>Confidentiality</h2>
      <p>
        Anything you share with Dr. Faryal — whether through the contact form or during a
        session — is treated as confidential. Session content is never shared with anyone
        outside of what is required to provide our services to you.
      </p>

      <h2>Third-Party Services</h2>
      <p>
        Our contact form is processed securely through Web3Forms, and our website is hosted on
        Vercel. These providers may process your data solely to deliver your message to us and
        to serve the website to your browser.
      </p>

      <h2>Data Security</h2>
      <p>
        We take reasonable precautions to protect the information you provide. However, no method
        of transmission over the internet is 100% secure, and we cannot guarantee absolute
        security.
      </p>

      <h2>Your Rights</h2>
      <p>
        You may request access to, correction of, or deletion of any personal information we hold
        about you at any time by contacting us using the details below.
      </p>

      <h2>Children's Privacy</h2>
      <p>
        Our services are intended for adults. We do not knowingly collect information from
        anyone under the age of 18.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be reflected on
        this page with an updated revision date.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please reach out to us at{' '}
        <a href="mailto:healwithdrfaryal@gmail.com">healwithdrfaryal@gmail.com</a>.
      </p>
    </LegalPageLayout>
    </>
  );
}
