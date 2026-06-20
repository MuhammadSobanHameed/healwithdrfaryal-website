import { LegalPageLayout } from '../components/LegalPageLayout';
import { SEO } from '../components/SEO';

export function TermsOfServicePage() {
  return (
    <>
    <SEO
      title="Terms of Service"
      description="Read the Terms of Service for HealwithDrFaryal — the terms governing use of this website and booking healing sessions with Dr. Faryal."
      path="/terms-of-service"
    />
    <LegalPageLayout title="Terms of Service" lastUpdated="June 15, 2026">
      <p>
        Welcome to HealwithDrFaryal. By accessing this website or booking a session with us, you
        agree to the following terms. Please read them carefully.
      </p>

      <h2>Our Services</h2>
      <p>
        HealwithDrFaryal offers holistic healing services, including hypnotherapy, Reiki healing,
        spiritual healing, guided meditation and breath work, face reading, and psychic & energy
        healing. Sessions are conducted virtually.
      </p>

      <h2>Not a Substitute for Medical or Mental Health Care</h2>
      <p>
        Our services are complementary and holistic in nature. They are <strong>not a substitute
        for professional medical, psychological, or psychiatric diagnosis, treatment, or
        advice</strong>. If you are experiencing a medical or mental health emergency, please
        contact a licensed healthcare provider or emergency services immediately. Always consult
        a qualified medical professional before making decisions about your health.
      </p>

      <h2>Bookings & Consultations</h2>
      <p>
        Consultations and sessions can be requested through our contact form. We will respond
        personally to confirm availability and next steps. Specific scheduling, rescheduling, and
        payment details will be communicated directly at the time of booking.
      </p>

      <h2>Confidentiality</h2>
      <p>
        We treat all conversations and information shared during consultations and sessions as
        confidential, in line with our <a href="/privacy-policy">Privacy Policy</a>.
      </p>

      <h2>Client Responsibility</h2>
      <p>
        You are responsible for the decisions you make based on guidance received during a
        session. Healing outcomes vary from person to person, and we do not guarantee specific
        results.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        All content on this website, including text, graphics, logos, and images, is the
        property of HealwithDrFaryal and may not be reproduced or used without prior written
        permission.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, HealwithDrFaryal shall not be held liable for any
        direct, indirect, incidental, or consequential damages arising from the use of our
        website or services.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We may update these Terms of Service from time to time. Continued use of our website or
        services after changes are posted constitutes acceptance of the updated terms.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about these Terms of Service, please reach out to us at{' '}
        <a href="mailto:healwithdrfaryal@gmail.com">healwithdrfaryal@gmail.com</a>.
      </p>
    </LegalPageLayout>
    </>
  );
}
