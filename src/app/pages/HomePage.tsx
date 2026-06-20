import { Hero } from '../components/Hero';
import { Marquee } from '../components/Marquee';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { Testimonials } from '../components/Testimonials';
import { BreathingWidget } from '../components/BreathingWidget';
import { FAQ } from '../components/FAQ';
import { SEO } from '../components/SEO';

export function HomePage() {
  return (
    <>
      <SEO
        title="Heal with Dr Faryal | Hypnotherapy, Reiki & Spiritual Healing"
        description="Transformational healing with Dr. Faryal — a Medical Doctor and certified Hypnotherapist, Reiki Healer & Face Reader. Virtual 1-on-1 sessions worldwide. Book your consultation today."
        path="/"
      />
      <Hero />
      <Marquee />
      <Services />
      <About />
      <Testimonials />
      <BreathingWidget />
      <FAQ />
    </>
  );
}
