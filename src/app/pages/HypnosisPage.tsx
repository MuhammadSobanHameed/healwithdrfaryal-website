import { motion } from 'motion/react';
import {
  Brain, RefreshCw, Heart, Sun, Wind, Target,
  Shield, Moon, Search, Zap, Sparkles, Wrench,
  ArrowRight, CheckCircle2, Crown, Tag,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import hypnosisImage from '../../imports/hypnosis.jpeg';
import { SEO } from '../components/SEO';

const pillars = [
  {
    icon: Brain,
    title: 'Deep Mind Healing',
    desc: 'Release limiting beliefs, fears, and emotional blocks that have been holding you back — reaching the subconscious root of your patterns.',
    color: 'from-[#2D6B68] to-[#7DB5B2]',
    shadow: 'shadow-[#2D6B68]/20',
  },
  {
    icon: RefreshCw,
    title: 'Reprogram Your Mind',
    desc: 'Replace negative thought loops with empowering beliefs. What the mind rehearses, the body and life begin to reflect.',
    color: 'from-[#7DB5B2] to-[#2D6B68]',
    shadow: 'shadow-[#7DB5B2]/20',
  },
  {
    icon: Heart,
    title: 'Emotional Freedom',
    desc: 'Heal past wounds, resolve trauma, and dissolve the negative emotional patterns that have quietly run your life.',
    color: 'from-[#C4897A] to-[#EAC0B4]',
    shadow: 'shadow-[#C4897A]/20',
  },
  {
    icon: Sun,
    title: 'Boost Confidence & Self Love',
    desc: "Build unshakeable self-worth and a positive inner image. Step into the version of yourself you've always known you could be.",
    color: 'from-[#EAC0B4] to-[#C4897A]',
    shadow: 'shadow-[#EAC0B4]/30',
  },
  {
    icon: Wind,
    title: 'Inner Peace & Clarity',
    desc: 'Calm the mental noise, reduce stress and anxiety, and reconnect with the stillness and clarity of your true self.',
    color: 'from-[#2D6B68] to-[#C4897A]',
    shadow: 'shadow-[#2D6B68]/20',
  },
  {
    icon: Target,
    title: 'Achieve Your Goals',
    desc: 'Enhance focus, motivation, and drive. Remove the unconscious resistance that has kept your dreams just out of reach.',
    color: 'from-[#C4897A] to-[#2D6B68]',
    shadow: 'shadow-[#C4897A]/20',
  },
];

const expectations = [
  { icon: Shield, text: 'Safe, supportive & confidential space' },
  { icon: Moon, text: 'Deep relaxation & guided hypnosis' },
  { icon: Search, text: 'Identify root causes & limiting patterns' },
  { icon: Zap, text: 'Positive suggestions & subconscious reprogramming' },
  { icon: Sparkles, text: 'Emotional release & energetic healing' },
  { icon: Wrench, text: 'Personalised tools for lasting transformation' },
];

const pricingPlans = [
  {
    name: 'Single Session',
    price: 200,
    originalPrice: null,
    period: 'Pay as you go',
    badge: null,
    features: [
      'One focused 60–90 minute hypnotherapy session',
      'Personalised approach to your specific goal',
      'Safe, confidential & deeply relaxing space',
      'Subconscious reprogramming for lasting change',
      'Guidance & techniques for at-home practice',
    ],
    cta: 'Book This Session',
    highlight: false,
    accent: 'terracotta',
  },
  {
    name: '6 Session Plan',
    price: 999,
    originalPrice: 1200,
    period: 'Complete healing journey',
    badge: 'Most Popular',
    features: [
      'Everything in a single session — 6 times over',
      'Structured plan for deep, lasting transformation',
      'Progress tracked & refined after every session',
      'Priority scheduling & flexible rebooking',
      'Save $201 vs. single sessions',
    ],
    cta: 'Choose This Plan',
    highlight: true,
  },
  {
    name: '8 Session Plan',
    price: 1400,
    originalPrice: 1600,
    period: 'Most comprehensive journey',
    badge: 'Best Value',
    features: [
      'Everything in the 6 session plan — and more',
      'Most comprehensive mind & emotion reset',
      'Bonus personalised guided meditation audio',
      'Ongoing email support between sessions',
      'Save $200 vs. single sessions',
    ],
    cta: 'Choose This Plan',
    highlight: false,
    accent: 'teal',
  },
];

export function HypnosisPage() {
  return (
    <div className="min-h-screen bg-[#F5EDE8] overflow-hidden">
      <SEO
        title="Hypnotherapy Sessions"
        description="Certified hypnotherapy with Dr. Faryal for anxiety, depression, phobias, PTSD, addiction & more. Subconscious healing through safe, guided virtual sessions. Single sessions from $200."
        path="/hypnosis"
      />

      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-20 pb-0 overflow-hidden bg-gradient-to-br from-[#F5EDE8] via-[#EAC0B4]/20 to-[#F5EDE8]">
        {/* Background radial glows */}
        <div className="absolute top-10 right-10 w-[500px] h-[500px] rounded-full bg-[#C4897A]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#7DB5B2]/15 blur-3xl pointer-events-none" />

        {/* Subtle dot grid */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #C4897A 1.5px, transparent 1.5px)', backgroundSize: '36px 36px' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 items-end">

            {/* LEFT — Image */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative order-2 lg:order-1 flex justify-center"
            >
              {/* Decorative ring behind image */}
              <div className="absolute inset-4 rounded-[2.5rem] border-2 border-dashed border-[#C4897A]/25 pointer-events-none" />

              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-[#C4897A]/20 max-w-sm w-full">
                <ImageWithFallback
                  src={hypnosisImage}
                  alt="Individual Hypnotherapy Sessions — HealwithDrFaryal"
                  className="w-full object-cover object-top"
                  style={{ maxHeight: '600px' }}
                />
                {/* Warm overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#C4897A]/20 via-transparent to-transparent" />
              </div>

              {/* Floating tag — top left */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-8 -left-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-[#C4897A]/10"
              >
                <div className="text-xs text-[#1A3A38]/50 font-medium">Modality</div>
                <div className="font-bold text-[#2D6B68] text-sm">Hypnotherapy</div>
              </motion.div>

              {/* Floating tag — bottom right */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                className="absolute bottom-16 -right-4 bg-white rounded-2xl px-4 py-3 shadow-xl border border-[#C4897A]/10"
              >
                <div className="text-xs text-[#1A3A38]/50 font-medium">Focus</div>
                <div className="font-bold text-[#C4897A] text-sm">Subconscious Mind</div>
              </motion.div>
            </motion.div>

            {/* RIGHT — Text */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
              className="order-1 lg:order-2 pb-16 lg:pb-24 space-y-7"
            >
              {/* Tag */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-[#C4897A]/25 shadow-sm"
              >
                <Brain className="w-4 h-4 text-[#C4897A]" />
                <span className="text-sm text-[#1A3A38]/70 tracking-wide">Individual Sessions</span>
              </motion.div>

              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.7 }}
                  className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#1A3A38] leading-tight"
                >
                  Individual
                </motion.h1>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.58, duration: 0.7 }}
                  className="block font-serif text-5xl sm:text-6xl lg:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-[#2D6B68] via-[#7DB5B2] to-[#C4897A] leading-tight"
                >
                  Hypnotherapy
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.68, duration: 0.7 }}
                  className="block font-serif text-5xl sm:text-6xl lg:text-7xl text-[#1A3A38] leading-tight"
                >
                  Sessions
                </motion.span>
              </div>

              {/* Heal · Transform · Empower */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="flex items-center gap-3 text-sm font-semibold tracking-[0.2em] uppercase text-[#C4897A]"
              >
                <span>Heal</span>
                <span className="w-1 h-1 rounded-full bg-[#C4897A]" />
                <span>Transform</span>
                <span className="w-1 h-1 rounded-full bg-[#C4897A]" />
                <span>Empower</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.7 }}
                className="text-lg text-[#1A3A38]/60 leading-relaxed max-w-lg"
              >
                Access your subconscious mind to release limiting beliefs, heal past traumas,
                and reprogram your thoughts for lasting positive change. Your mind holds the
                key — healing lies within.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 pt-2"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] text-white font-semibold hover:shadow-2xl hover:shadow-[#2D6B68]/30 hover:scale-105 transition-all duration-300 px-8"
                >
                  <Link to="/contact">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Book a Session
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  size="lg"
                  className="border-[#2D6B68]/30 text-[#2D6B68] hover:bg-[#2D6B68]/5 transition-all duration-300 px-8"
                >
                  <a href="#pillars">
                    What's Included <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── PULL QUOTE ───────────────────────────────────── */}
      <div className="relative bg-gradient-to-r from-[#1A3A38] via-[#2D6B68] to-[#1A3A38] py-14 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, #EAC0B4 1px, transparent 1px)', backgroundSize: '44px 44px' }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-3xl mx-auto px-4 text-center"
        >
          <div className="text-[#EAC0B4]/40 font-serif text-8xl leading-none mb-2 select-none">"</div>
          <p className="font-serif text-2xl sm:text-3xl text-white leading-relaxed -mt-8">
            Your mind holds the key.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EAC0B4] to-[#7DB5B2]">
              To healing lies within.
            </span>
          </p>
        </motion.div>
      </div>

      {/* ─── 6 PILLARS ────────────────────────────────────── */}
      <section id="pillars" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-5">
              Six Pillars of Transformation
            </h2>
            <p className="text-[#1A3A38]/50 max-w-2xl mx-auto text-lg">
              Every hypnotherapy session with Dr. Faryal is designed to work across all six
              dimensions of your healing journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group relative"
              >
                {/* Glow on hover */}
                <div className={`absolute -inset-px rounded-3xl bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-sm`} />

                <div className={`relative h-full bg-[#F5EDE8]/60 rounded-3xl p-7 border border-white hover:border-transparent hover:shadow-xl ${p.shadow} transition-all duration-300`}>
                  {/* Large number watermark */}
                  <div className="absolute top-4 right-5 text-6xl font-bold text-[#1A3A38]/5 select-none leading-none">
                    {String(i + 1).padStart(2, '0')}
                  </div>

                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <p.icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="font-serif text-xl text-[#1A3A38] mb-3">{p.title}</h3>
                  <p className="text-sm text-[#1A3A38]/60 leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHAT TO EXPECT ───────────────────────────────── */}
      <section className="py-24 bg-[#F5EDE8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left — heading + description */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2D6B68]/10">
                <Moon className="w-4 h-4 text-[#2D6B68]" />
                <span className="text-sm font-semibold text-[#2D6B68] tracking-wide uppercase">In Your Session</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] leading-tight">
                What to
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2D6B68] to-[#C4897A]">
                  Expect
                </span>
              </h2>
              <p className="text-[#1A3A38]/60 text-lg leading-relaxed">
                Every session is a personalised, deeply safe experience. Dr. Faryal holds
                space for your healing with full presence, compassion, and expertise.
              </p>

              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] text-white font-semibold hover:shadow-xl hover:shadow-[#2D6B68]/30 hover:scale-105 transition-all duration-300 px-8"
              >
                <Link to="/contact">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Book Your Session
                </Link>
              </Button>
            </motion.div>

            {/* Right — checklist */}
            <div className="space-y-4">
              {expectations.map((e, i) => (
                <motion.div
                  key={e.text}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.09, duration: 0.55 }}
                  className="flex items-center gap-4 bg-white rounded-2xl px-5 py-4 shadow-sm border border-[#2D6B68]/8 hover:shadow-md hover:border-[#2D6B68]/20 transition-all duration-300"
                >
                  <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-[#2D6B68]/10 to-[#7DB5B2]/10 flex items-center justify-center">
                    <e.icon className="w-5 h-5 text-[#2D6B68]" />
                  </div>
                  <span className="text-[#1A3A38]/75 font-medium">{e.text}</span>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ─── PRICING ──────────────────────────────────────── */}
      <section id="pricing" className="relative py-24 bg-white overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#7DB5B2]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#C4897A]/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2D6B68]/10 mb-4">
              <Tag className="w-4 h-4 text-[#2D6B68]" />
              <span className="text-sm font-semibold text-[#2D6B68] tracking-wide uppercase">Investment in Yourself</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-5">
              Sessions &amp;
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2D6B68] to-[#C4897A]">
                Healing Plans
              </span>
            </h2>
            <p className="text-[#1A3A38]/50 max-w-2xl mx-auto text-lg">
              Choose the path that fits your healing journey — a single focused session,
              or save with a multi-session transformation plan.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {pricingPlans.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`relative rounded-3xl p-8 flex flex-col h-full ${
                  plan.highlight
                    ? 'bg-gradient-to-br from-[#2D6B68] to-[#1A3A38] text-white shadow-2xl shadow-[#2D6B68]/30 md:scale-105 md:-translate-y-2'
                    : plan.accent === 'terracotta'
                      ? 'bg-gradient-to-br from-[#EAC0B4]/80 via-[#EAC0B4]/30 to-white border-2 border-[#C4897A]/30 shadow-lg shadow-[#C4897A]/10'
                      : 'bg-gradient-to-br from-[#7DB5B2]/60 via-[#7DB5B2]/15 to-white border-2 border-[#2D6B68]/25 shadow-lg shadow-[#2D6B68]/10'
                }`}
              >
                {plan.badge && (
                  <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-lg flex items-center gap-1.5 whitespace-nowrap ${
                    plan.highlight
                      ? 'bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-[#1A3A38]'
                      : 'bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] text-white'
                  }`}>
                    <Crown className="w-3.5 h-3.5" />
                    {plan.badge}
                  </div>
                )}

                <h3 className={`font-serif text-2xl mb-1 ${plan.highlight ? 'text-white' : 'text-[#1A3A38]'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-6 ${plan.highlight ? 'text-white/60' : 'text-[#1A3A38]/50'}`}>
                  {plan.period}
                </p>

                <div className="mb-6 flex items-end gap-2">
                  <span className={`font-serif text-5xl ${plan.highlight ? 'text-white' : 'text-[#1A3A38]'}`}>
                    ${plan.price}
                  </span>
                  {plan.originalPrice && (
                    <span className={`text-lg line-through mb-2 ${plan.highlight ? 'text-white/40' : 'text-[#1A3A38]/30'}`}>
                      ${plan.originalPrice}
                    </span>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 mt-0.5 shrink-0 ${
                        plan.highlight ? 'text-[#7DB5B2]' : plan.accent === 'terracotta' ? 'text-[#C4897A]' : 'text-[#2D6B68]'
                      }`} />
                      <span className={`text-sm leading-relaxed ${plan.highlight ? 'text-white/85' : 'text-[#1A3A38]/70'}`}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  className={
                    plan.highlight
                      ? 'w-full bg-white text-[#2D6B68] hover:bg-[#F5EDE8] font-semibold hover:scale-105 transition-all duration-300'
                      : plan.accent === 'terracotta'
                        ? 'w-full bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-white hover:shadow-xl hover:shadow-[#C4897A]/30 hover:scale-105 transition-all duration-300'
                        : 'w-full bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] text-white hover:shadow-xl hover:shadow-[#2D6B68]/30 hover:scale-105 transition-all duration-300'
                  }
                >
                  <Link to="/contact">
                    <Sparkles className="w-4 h-4 mr-2" />
                    {plan.cta}
                  </Link>
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
