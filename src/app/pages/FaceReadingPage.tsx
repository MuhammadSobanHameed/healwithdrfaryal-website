import { motion } from 'motion/react';
import {
  Eye, Brain, Zap, Shield, MessageCircle, Anchor, Mountain,
  Sparkles, Heart, Star, Lock, Gem, Sun, ArrowRight, CheckCircle2, Crown,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import faceReadingImage from '../../imports/facereading.jpeg';
import { SEO } from '../components/SEO';

const faceFeatures = [
  {
    icon: Brain,
    label: 'Forehead',
    desc: 'Thinking Patterns & Wisdom',
    detail: 'Reveals your intellectual style, depth of wisdom, and how you process the world — identifying whether you are an intuitive thinker or a deep analytical mind.',
  },
  {
    icon: Eye,
    label: 'Eyes',
    desc: 'Emotional Insight & Intuition',
    detail: 'The windows to your soul — reflect emotional depth, intuitive gifts, past experiences, and the unspoken truths your heart carries within.',
  },
  {
    icon: Zap,
    label: 'Eyebrows',
    desc: 'Drive & Motivation',
    detail: 'Shape and placement reveals your ambition, leadership style, determination, and the inner fire that propels you forward in life.',
  },
  {
    icon: Shield,
    label: 'Nose',
    desc: 'Confidence & Willpower',
    detail: 'Indicates your self-confidence, personal boundaries, relationship with resources, and the strength of your inner willpower.',
  },
  {
    icon: MessageCircle,
    label: 'Lips',
    desc: 'Communication Style',
    detail: 'Reveals how you express yourself emotionally, your relationship with truth, creativity, and your deepest patterns of communication.',
  },
  {
    icon: Anchor,
    label: 'Chin',
    desc: 'Determination & Strength',
    detail: 'Shows your grounding energy, endurance, and your ability to persist through challenges and see things through to completion.',
  },
  {
    icon: Mountain,
    label: 'Jawline',
    desc: 'Life Approach & Resilience',
    detail: 'Reflects your resilience, how you stand your ground in life, and your relationship with structure, authority, and personal boundaries.',
  },
];

const energyFeatures = [
  {
    icon: Sun,
    label: 'Aura Field',
    desc: 'Your Overall Energy Vibration',
    detail: 'The luminous field surrounding your body — revealing your vitality, emotional state, spiritual health, and current life force frequency.',
  },
  {
    icon: Heart,
    label: 'Emotional Energy',
    desc: 'Feelings, Patterns & Sensitivity',
    detail: 'Identifies unresolved emotional wounds, deeply held grief, recurring relationship patterns, and the sensitive centres needing healing.',
  },
  {
    icon: Brain,
    label: 'Mental Energy',
    desc: 'Thoughts, Clarity & Focus',
    detail: 'Uncovers mental loops, limiting beliefs, overthinking patterns, and the subconscious streams shaping your reality and daily choices.',
  },
  {
    icon: Star,
    label: 'Spiritual Alignment',
    desc: 'Soul Purpose & Higher Self',
    detail: 'Reveals your soul contract, divine gifts, karmic lessons, and your current alignment — or misalignment — with your highest path.',
  },
  {
    icon: Lock,
    label: 'Energy Blocks',
    desc: 'Hidden Blockages & Imbalances',
    detail: 'Locates where energy has become stuck or congested in your field — often the hidden root cause of persistent physical or emotional issues.',
  },
  {
    icon: Gem,
    label: 'Strength Zones',
    desc: 'Natural Gifts & Potentials',
    detail: 'Illuminates your innate talents, soul gifts, areas of natural genius, and the unique energetic contributions you are here to offer the world.',
  },
];

const sessionSteps = [
  {
    step: '01',
    title: 'Sacred Opening',
    desc: 'Dr. Faryal opens the space with intention — creating a safe, sacred container for your reading to unfold with full presence and clarity.',
  },
  {
    step: '02',
    title: 'Face Feature Analysis',
    desc: 'Using the ancient art of physiognomy, each feature of your face is read to reveal your personality, soul story, and life patterns.',
  },
  {
    step: '03',
    title: 'Energy Field Scan',
    desc: 'A deep intuitive scan of your aura and energetic body to locate blockages, imbalances, and hidden gifts waiting to emerge.',
  },
  {
    step: '04',
    title: 'Guidance & Integration',
    desc: 'You receive personalised insights, healing suggestions, and practical tools to integrate the revelations from your session into real life.',
  },
];

const floatAnimation = {
  animate: { y: [0, -10, 0] },
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' as const },
};

const pricingPlans = [
  {
    name: 'Face Reading',
    price: 150,
    period: 'Single session',
    badge: null,
    features: [
      'In-depth reading of all 7 facial zones',
      'Personality, soul story & life pattern insights',
      'Discover your natural strengths & inner drives',
      'Personalised guidance based on your features',
      'Session summary with key takeaways',
    ],
    cta: 'Book Face Reading',
    highlight: false,
  },
  {
    name: 'Face Reading & Current Energy Reading',
    price: 275,
    period: 'Complete reading session',
    badge: 'Most Comprehensive',
    features: [
      'Everything in the Face Reading session',
      'Full energy field & aura scan across 6 zones',
      'Uncover current emotional & mental blockages',
      'Spiritual alignment & soul purpose insights',
      'Personalised healing suggestions & next steps',
    ],
    cta: 'Book Complete Reading',
    highlight: true,
  },
];

export function FaceReadingPage() {
  return (
    <div className="min-h-screen bg-[#F5EDE8] overflow-hidden">
      <SEO
        title="Face Reading & Energy Reading"
        description="Discover your personality, soul story & life patterns through Face Reading (Physiognomy) with Dr. Faryal. Add a Current Energy Reading for full aura & chakra insight. From $150."
        path="/facereading"
      />

      {/* ─── HERO ─────────────────────────────────────────── */}
      <section className="relative pt-24 bg-gradient-to-br from-[#0F2220] via-[#1A3A38] to-[#2D6B68] overflow-hidden">
        {/* Background glow orbs */}
        <div className="absolute top-20 -left-20 w-96 h-96 rounded-full bg-[#7DB5B2]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#C4897A]/15 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#2D6B68]/20 blur-3xl pointer-events-none" />

        {/* Decorative dots grid */}
        <div className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #7DB5B2 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-end">

            {/* Left — Text */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="pb-16 lg:pb-28 space-y-7"
            >
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
              >
                <Eye className="w-4 h-4 text-[#EAC0B4]" />
                <span className="text-sm text-[#EAC0B4] tracking-wide">Ancient Wisdom · Modern Insight</span>
              </motion.div>

              <div className="space-y-2">
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white leading-tight"
                >
                  Face Reading
                </motion.h1>
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.7 }}
                  className="block font-serif text-5xl sm:text-6xl lg:text-7xl text-transparent bg-clip-text bg-gradient-to-r from-[#EAC0B4] via-[#C4897A] to-[#7DB5B2] leading-tight"
                >
                  & Energy Reading
                </motion.span>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.7 }}
                className="text-lg text-white/65 leading-relaxed max-w-lg"
              >
                Your face is a sacred map — every feature a story written by your soul.
                Combined with a deep energy reading, Dr. Faryal unveils the hidden patterns,
                karmic imprints, and unique gifts encoded within your very being.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 pt-2"
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-[#1A3A38] font-semibold hover:shadow-2xl hover:shadow-[#C4897A]/40 hover:scale-105 transition-all duration-300 px-8"
                >
                  <Link to="/contact">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Book Your Reading
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  asChild
                  className="border-white/25 text-white bg-white/5 hover:bg-white/15 transition-all duration-300 px-8"
                >
                  <a href="#face-reading">
                    Explore More <ArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </motion.div>

              {/* Mini stats */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="flex gap-8 pt-4"
              >
                {[
                  { number: '7', label: 'Facial Features Read' },
                  { number: '6', label: 'Energy Zones Scanned' },
                  { number: '1', label: 'Unique Blueprint — Yours' },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-bold text-[#7DB5B2]">{s.number}</div>
                    <div className="text-xs text-white/50 leading-tight max-w-[80px]">{s.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Image */}
            <motion.div
              initial={{ opacity: 0, y: 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
              className="relative flex justify-center"
            >
              {/* Glow behind image */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#C4897A]/20 to-[#2D6B68]/20 rounded-t-3xl blur-2xl scale-95 translate-y-4" />
              <div className="relative rounded-t-3xl overflow-hidden shadow-2xl shadow-black/40 max-w-md w-full">
                <ImageWithFallback
                  src={faceReadingImage}
                  alt="Face Reading & Energy Reading — HealwithDrFaryal"
                  className="w-full object-cover object-top"
                  style={{ maxHeight: '620px' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2220]/40 via-transparent to-transparent" />
              </div>

              {/* Floating badge left */}
              <motion.div
                {...floatAnimation}
                className="absolute left-0 top-[30%] bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-2xl border border-[#2D6B68]/10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2D6B68] to-[#7DB5B2] flex items-center justify-center">
                    <Eye className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-[#1A3A38]/50 font-medium">Features Analysed</div>
                    <div className="text-lg font-bold text-[#2D6B68]">7 Facial Zones</div>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge right */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute right-0 top-[55%] bg-white/95 backdrop-blur-sm rounded-2xl px-4 py-3 shadow-2xl border border-[#C4897A]/10"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#C4897A] to-[#EAC0B4] flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-[#1A3A38]/50 font-medium">Energy Zones</div>
                    <div className="text-lg font-bold text-[#C4897A]">6 Aura Layers</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TAGLINE STRIP ─────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-[#C4897A] via-[#D4A090] to-[#C4897A] py-5 text-center overflow-hidden"
      >
        <p className="font-serif text-[#1A3A38] text-base sm:text-lg tracking-[0.25em] uppercase">
          ✦ &nbsp; Discover Your Hidden Patterns &amp; Energetic Blueprint &nbsp; ✦
        </p>
      </motion.div>

      {/* ─── FACE READING SECTION ──────────────────────────── */}
      <section id="face-reading" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2D6B68]/10 mb-5">
              <Eye className="w-4 h-4 text-[#2D6B68]" />
              <span className="text-sm font-semibold text-[#2D6B68] tracking-wide uppercase">Part One</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-5">
              Face Reading
            </h2>
            <p className="text-[#1A3A38]/55 max-w-2xl mx-auto text-lg leading-relaxed">
              The ancient art of physiognomy — reading the soul's story written across every
              contour, line, and feature of your unique face.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {faceFeatures.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.55 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="group relative bg-white border border-[#2D6B68]/10 rounded-2xl p-6 overflow-hidden cursor-default
                  hover:border-[#2D6B68]/30 hover:shadow-xl hover:shadow-[#2D6B68]/10 transition-colors duration-300"
              >
                {/* Subtle gradient fill on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#2D6B68]/0 to-[#7DB5B2]/0 group-hover:from-[#2D6B68]/5 group-hover:to-[#7DB5B2]/5 transition-all duration-500 rounded-2xl" />

                <div className="relative">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#2D6B68] to-[#7DB5B2] flex items-center justify-center mb-4 shadow-md group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#2D6B68]/30 transition-all duration-300">
                    <f.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1A3A38] mb-1">{f.label}</h3>
                  <p className="text-xs font-semibold text-[#C4897A] mb-3 uppercase tracking-wide">{f.desc}</p>
                  <p className="text-sm text-[#1A3A38]/60 leading-relaxed">{f.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WAVE DIVIDER ──────────────────────────────────── */}
      <div className="relative h-20 bg-white">
        <svg viewBox="0 0 1440 80" className="absolute bottom-0 w-full" fill="#F5EDE8" preserveAspectRatio="none">
          <path d="M0,80 C240,0 480,80 720,40 C960,0 1200,80 1440,40 L1440,80 Z" />
        </svg>
      </div>

      {/* ─── ENERGY READING SECTION ────────────────────────── */}
      <section className="py-24 bg-[#F5EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C4897A]/15 mb-5">
              <Sparkles className="w-4 h-4 text-[#C4897A]" />
              <span className="text-sm font-semibold text-[#C4897A] tracking-wide uppercase">Part Two</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-5">
              Energy Reading
            </h2>
            <p className="text-[#1A3A38]/55 max-w-2xl mx-auto text-lg leading-relaxed">
              Beyond what the eye can see — a deep intuitive scan of your energetic body to reveal
              what truly shapes your emotions, patterns, and spiritual path.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {energyFeatures.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.55 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="group relative bg-white border border-[#C4897A]/15 rounded-2xl p-7 overflow-hidden cursor-default
                  hover:border-[#C4897A]/35 hover:shadow-xl hover:shadow-[#C4897A]/10 transition-colors duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#C4897A]/0 to-[#EAC0B4]/0 group-hover:from-[#C4897A]/5 group-hover:to-[#EAC0B4]/8 transition-all duration-500 rounded-2xl" />

                <div className="relative">
                  <div className="w-13 h-13 w-12 h-12 rounded-xl bg-gradient-to-br from-[#C4897A] to-[#EAC0B4] flex items-center justify-center mb-5 shadow-md group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-[#C4897A]/30 transition-all duration-300">
                    <f.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-serif text-xl text-[#1A3A38] mb-1">{f.label}</h3>
                  <p className="text-xs font-semibold text-[#2D6B68] mb-3 uppercase tracking-wide">{f.desc}</p>
                  <p className="text-sm text-[#1A3A38]/60 leading-relaxed">{f.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WAVE DIVIDER 2 ────────────────────────────────── */}
      <div className="relative h-20 bg-[#F5EDE8]">
        <svg viewBox="0 0 1440 80" className="absolute bottom-0 w-full" fill="white" preserveAspectRatio="none">
          <path d="M0,0 C360,80 1080,0 1440,80 L1440,80 L0,80 Z" />
        </svg>
      </div>

      {/* ─── YOUR SESSION STEPS ────────────────────────────── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-5">
              What Happens In Your Session
            </h2>
            <p className="text-[#1A3A38]/55 max-w-xl mx-auto text-lg">
              Each reading is a deeply personal and sacred experience — no two are ever the same.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {sessionSteps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                className="flex gap-5 p-6 rounded-2xl bg-gradient-to-br from-[#F5EDE8] to-white border border-[#2D6B68]/8 hover:shadow-lg hover:shadow-[#2D6B68]/8 transition-all duration-300"
              >
                <div className="shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-[#1A3A38] to-[#2D6B68] flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-sm tracking-wider">{s.step}</span>
                </div>
                <div>
                  <h3 className="font-serif text-lg text-[#1A3A38] mb-2">{s.title}</h3>
                  <p className="text-sm text-[#1A3A38]/60 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ──────────────────────────────────────── */}
      <section id="pricing" className="relative py-24 bg-[#F5EDE8] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#7DB5B2]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#C4897A]/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2D6B68]/10 mb-4">
              <Sparkles className="w-4 h-4 text-[#2D6B68]" />
              <span className="text-sm font-semibold text-[#2D6B68] tracking-wide uppercase">Investment in Yourself</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-5">
              Choose Your
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2D6B68] to-[#C4897A]">
                Reading Session
              </span>
            </h2>
            <p className="text-[#1A3A38]/50 max-w-2xl mx-auto text-lg">
              A focused face reading, or the complete experience with a full energy &amp; aura
              reading included.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 items-start max-w-4xl mx-auto">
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
                    ? 'bg-gradient-to-br from-[#1A3A38] via-[#2D6B68] to-[#1A3A38] text-white shadow-2xl shadow-[#2D6B68]/30 md:scale-105 md:-translate-y-2'
                    : 'bg-gradient-to-br from-[#7DB5B2]/50 via-[#7DB5B2]/15 to-white border-2 border-[#2D6B68]/20 shadow-lg shadow-[#2D6B68]/10'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-lg flex items-center gap-1.5 whitespace-nowrap bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-[#1A3A38]">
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

                <div className="mb-6">
                  <span className={`font-serif text-5xl ${plan.highlight ? 'text-white' : 'text-[#1A3A38]'}`}>
                    ${plan.price}
                  </span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 mt-0.5 shrink-0 ${plan.highlight ? 'text-[#EAC0B4]' : 'text-[#2D6B68]'}`} />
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
                      ? 'w-full bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-[#1A3A38] font-semibold hover:shadow-xl hover:shadow-[#C4897A]/30 hover:scale-105 transition-all duration-300'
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
