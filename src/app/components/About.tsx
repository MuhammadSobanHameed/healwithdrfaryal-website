import { motion } from 'motion/react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import drFaryalIntro from '../../imports/dr_faryal_intro.jpeg';

export function About() {
  const qualities = [
    {
      title: 'Personalised Insights',
      description: 'Understand your unique patterns, strengths & life path.',
      gradient: 'from-[#2D6B68] to-[#7DB5B2]',
    },
    {
      title: 'Clarity & Direction',
      description: 'Get clear answers and the guidance you seek.',
      gradient: 'from-[#7DB5B2] to-[#C4897A]',
    },
    {
      title: 'Emotional Support',
      description: 'Feel heard, supported & understood in a safe, compassionate space.',
      gradient: 'from-[#C4897A] to-[#EAC0B4]',
    },
    {
      title: 'Energetic Alignment',
      description: 'Align your energy and remove what no longer serves you.',
      gradient: 'from-[#2D6B68] to-[#1A3A38]',
    },
    {
      title: 'Healing Solutions',
      description: 'Receive practical tools, healing methods & soul empowered solutions.',
      gradient: 'from-[#7DB5B2] to-[#2D6B68]',
    },
    {
      title: 'Empowerment',
      description: 'Gain clarity, confidence & tools to create the life you desire.',
      gradient: 'from-[#C4897A] to-[#2D6B68]',
    },
  ];

  const whatToExpect = [
    'A warm & confidential 1-on-1 conversation with Dr. Faryal',
    'Intuitive guidance tailored to your unique journey',
    'Answers to your questions & life concerns',
    'Actionable steps for healing, growth & transformation',
    'Support, clarity & compassionate advice',
    'A safe, non-judgmental & empowering space',
  ];

  return (
    <section id="about" className="relative pt-10 pb-24 overflow-x-hidden bg-white">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-gradient-to-br from-[#7DB5B2]/20 to-transparent blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-gradient-to-br from-[#EAC0B4]/30 to-transparent blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <span className="text-sm text-[#2D6B68]">About Dr Faryal</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A3A38] mb-4">
            A Personal Conversation
            <span className="block bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] bg-clip-text text-transparent pb-2">
              That Can Change Your Life
            </span>
          </h2>
          {/* Tagline strip */}
          <div className="flex items-center justify-center gap-3 text-sm tracking-widest uppercase text-[#C4897A]/80">
            <span>Guidance</span>
            <span className="w-1 h-1 rounded-full bg-[#C4897A]/40" />
            <span>Clarity</span>
            <span className="w-1 h-1 rounded-full bg-[#C4897A]/40" />
            <span>Healing</span>
            <span className="w-1 h-1 rounded-full bg-[#C4897A]/40" />
            <span>Transformation</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#2D6B68]/10">
              <img
                src={drFaryalIntro}
                alt="Consultation Call with Dr. Faryal"
                className="w-full object-cover"
              />
              <div className="absolute inset-0 border-4 border-[#C4897A]/20 rounded-3xl pointer-events-none" />
              <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-[#C4897A]" />
              <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-[#C4897A]" />
            </div>

            {/* Floating quote card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -bottom-6 -right-4 bg-white rounded-2xl p-5 shadow-xl border border-[#C4897A]/20 max-w-[260px]"
            >
              <p className="text-sm italic text-[#1A3A38]/70 mb-2 leading-relaxed">
                "One conversation can bring clarity. Clarity can change everything."
              </p>
              <div className="h-px w-full bg-gradient-to-r from-[#C4897A] to-transparent" />
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <h3 className="font-serif text-3xl sm:text-4xl text-[#2D6B68]">
                  Dr. Faryal's Story
                </h3>
                <div className="h-1 w-16 rounded-full bg-gradient-to-r from-[#2D6B68] to-[#C4897A]" />
              </div>
              <div className="space-y-4 text-base text-[#1A3A38]/75 leading-loose">
                <p>
                  Dr. Faryal is a gifted healer and intuitive guide whose work bridges ancient
                  wisdom with modern healing. Trained in{' '}
                  <span className="text-[#2D6B68] font-medium">
                    Face Reading, Hypnotherapy, Reiki, Affirmations, Breathwork and Emotional Healing
                  </span>
                  , she brings a uniquely holistic lens to every consultation.
                </p>
                <p>
                  Her sessions are a warm, confidential space — a 1-on-1 conversation designed
                  to bring you{' '}
                  <span className="text-[#2D6B68] font-medium">
                    clarity, direction, and real, actionable steps
                  </span>{' '}
                  toward the life you deserve.{' '}
                  <span className="italic text-[#1A3A38]/55">No judgement. No pressure.</span>{' '}
                  Just guidance that meets you exactly where you are.
                </p>
              </div>
            </div>

            {/* 6 Qualities grid */}
            <div className="grid sm:grid-cols-2 gap-3">
              {qualities.map((quality, index) => (
                <motion.div
                  key={quality.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white/60 border border-[#C4897A]/10 hover:shadow-md hover:shadow-[#2D6B68]/8 hover:border-[#2D6B68]/20 transition-all duration-300"
                >
                  <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-br ${quality.gradient} flex-shrink-0 mt-1.5`} />
                  <div>
                    <h5 className="text-sm font-semibold text-[#2D6B68] mb-0.5">{quality.title}</h5>
                    <p className="text-xs text-[#1A3A38]/65 leading-relaxed">{quality.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* What to Expect */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-[#EAC0B4]/25 to-[#7DB5B2]/10 rounded-2xl p-6 border border-[#C4897A]/20"
            >
              <h4 className="font-serif text-lg text-[#2D6B68] mb-4">What to Expect</h4>
              <div className="space-y-2.5">
                {whatToExpect.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2D6B68] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#1A3A38]/75 leading-relaxed">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
