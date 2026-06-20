import { Contact } from '../components/Contact';
import { SEO } from '../components/SEO';

export function ContactPage() {
  return (
    <div className="pt-32">
      <SEO
        title="Contact & Book a Session"
        description="Book your healing session with Dr. Faryal. Send a message or start with a 30-minute Consultation Call ($45) to find the right path — hypnotherapy, Reiki, face reading or spiritual healing."
        path="/contact"
      />
      <h1 className="sr-only">Contact Dr. Faryal — Book Your Healing Session</h1>
      <Contact />
    </div>
  );
}
