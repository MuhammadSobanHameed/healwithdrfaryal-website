import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from './ui/accordion';

export function FAQ() {
  const faqs = [
    {
      question: 'What qualifications does Dr. Faryal have?',
      answer: 'Dr. Faryal is a qualified Medical Doctor with a deep background in Psychology and Psychiatry. She is also a Certified Hypnotherapist, Silva Method Coach, Silva Intuition System Coach, Certified Reiki Healer, NLP Practitioner, Narcissist Trauma Healer, Timeline Therapist, DBT Coach, EFT Practitioner, Mindfulness & Meditation Coach, and Personality Reader (Physiognomist). Her dual expertise as both a medical professional and holistic healer sets her apart in providing truly integrative care.'
    },
    {
      question: 'What services does Dr. Faryal offer?',
      answer: 'Dr. Faryal offers Hypnotherapy (single sessions and multi-session plans), Reiki Healing (virtual group and individual), Face Reading & Current Energy Reading, Spiritual Healing, Kundalini Awakening, Guided Meditation & Breathwork, and Couple & Relationship Counselling. The comprehensive Two Months Healing Plan combines all modalities for a full Mental, Physical & Spiritual Reset. A 30-minute Consultation Call ($45) is also available if you\'re unsure where to start.'
    },
    {
      question: 'Are sessions in-person or online?',
      answer: 'All sessions are conducted virtually, so you can receive healing from the comfort of your own home, anywhere in the world. Distance is no barrier — energy healing, Reiki, and hypnotherapy are equally powerful online. All you need is a quiet, private space and a stable internet connection.'
    },
    {
      question: 'What conditions can hypnotherapy help with?',
      answer: 'Dr. Faryal\'s hypnotherapy practice addresses a wide range of challenges including Anxiety, Depression, Phobias, Suicidal Thoughts, Procrastination, Anger Management, PTSD, Smoking Addiction, Pain Management, and OCD. She also works with couples on relationship counselling, sexual disorders, and Law of Attraction practices, and acts as an accountability life coach for clients with big goals.'
    },
    {
      question: 'What is the Two Months Healing Plan?',
      answer: 'The Two Months Healing Plan is Dr. Faryal\'s most comprehensive offering at $1,888 (reduced from $2,500). It is a complete Mental, Physical & Spiritual Reset that includes: a Single Consultation Session, a Face Reading & Current Energy Reading Session, 14 Days of Distance Reiki Healing, 8 Hypnotherapy Sessions, Weekly Breathwork & Guided Meditation Homework, 4 Reiki Sessions for Chakra & Spiritual Cleansing, and ongoing Follow-Ups via text throughout the journey.'
    },
    {
      question: 'What is Face Reading and how does it work?',
      answer: 'Face Reading (Physiognomy) is the art of uncovering personality, soul story, and life patterns through the features of the face. Dr. Faryal analyses all 7 facial zones to reveal your natural strengths, inner drives, and subconscious patterns. The combined Face Reading & Current Energy Reading session ($275) adds a full energy field and aura scan across 6 zones, uncovering emotional blockages, spiritual alignment, and personalised healing suggestions.'
    },
    {
      question: 'How does Distance Reiki work?',
      answer: 'Reiki energy transcends physical distance — healing intention can be directed to anyone, anywhere in the world. During a distance Reiki session, Dr. Faryal channels healing energy to you remotely, clearing your chakras, releasing energetic blockages, and restoring balance to your body, mind, and soul. The 14-Day Group Reiki Program ($444) delivers daily energy healing for two weeks, while the Individual Live Reiki & Breathwork session ($333) is a personalised one-on-one experience.'
    },
    {
      question: 'How do I know which service is right for me?',
      answer: 'The best first step is a 30-minute Consultation Call ($45). Dr. Faryal will listen to your situation, answer your questions, and guide you toward the most suitable healing path. You can also browse the individual service pages on this website for detailed information — or simply reach out through the Contact page and Dr. Faryal will personally get back to you.'
    }
  ];

  return (
    <section className="relative py-24 overflow-hidden bg-white">
      {/* FAQ Structured Data for SEO rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          }),
        }}
      />

      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-40 right-20 w-80 h-80 rounded-full bg-gradient-to-br from-[#7DB5B2]/30 to-transparent blur-3xl" />
        <div className="absolute bottom-40 left-20 w-96 h-96 rounded-full bg-gradient-to-br from-[#EAC0B4]/30 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAC0B4]/30 border border-[#C4897A]/30 mb-4">
            <Sparkles className="w-4 h-4 text-[#C4897A]" />
            <span className="text-sm text-[#2D6B68]">Common Questions</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A3A38] mb-4">
            Frequently Asked
            <span className="block bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] bg-clip-text text-transparent pb-2">
              Questions
            </span>
          </h2>
          <p className="text-lg text-[#1A3A38]/70">
            Everything you need to know about beginning your healing journey
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-8 shadow-xl border border-[#C4897A]/20"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-[#C4897A]/10 rounded-2xl px-6 data-[state=open]:bg-gradient-to-r data-[state=open]:from-[#EAC0B4]/10 data-[state=open]:to-[#7DB5B2]/5 transition-all"
              >
                <AccordionTrigger className="text-left hover:no-underline py-6">
                  <span className="font-serif text-lg text-[#2D6B68] pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-[#1A3A38]/80 leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-[#EAC0B4]/30 to-[#7DB5B2]/20 rounded-2xl p-6 border border-[#C4897A]/20">
            <p className="text-[#1A3A38]/80 mb-2">
              Still have questions?
            </p>
            <p className="text-[#2D6B68] font-serif text-xl">
              Book a 30-minute Consultation Call for $45 and discover how Dr. Faryal can support your healing journey
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
