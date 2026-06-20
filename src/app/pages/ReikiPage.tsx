import { motion } from 'motion/react';
import {
  Globe, CalendarDays, Zap,
  Moon, Heart, Users, Brain,
  Sparkles, ShieldCheck, Droplets, AlignCenter, Flame, Star, Compass,
  HandHeart, Wind, Flower2, CheckCircle2,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import reikiImage from '../../imports/reiki.jpeg';
import reikiSessionsImage from '../../imports/reiki_image2.jpeg';
import reikiPageImage from '../../imports/reikipage_image.jpeg';
import { SEO } from '../components/SEO';

const benefits = [
  {
    icon: Globe,
    title: '100% Virtual Healing',
    desc: 'Powerful Reiki energy sent directly to you from anywhere in the world. Distance is no barrier — energy knows no limits.',
    accent: '#2D6B68',
    bg: 'from-[#2D6B68] to-[#7DB5B2]',
  },
  {
    icon: Moon,
    title: 'Deep Relaxation & Stress Relief',
    desc: 'Calm your mind, soothe your body, and uplift your spirit. Feel the tension melt away as healing energy flows through you.',
    accent: '#7DB5B2',
    bg: 'from-[#7DB5B2] to-[#2D6B68]',
  },
  {
    icon: CalendarDays,
    title: '15 Days of Daily Healing',
    desc: 'Consistent daily energy cleansing, balancing, and realignment over a full 15 days — creating deep and lasting transformation.',
    accent: '#2D6B68',
    bg: 'from-[#2D6B68] to-[#C4897A]',
  },
  {
    icon: Heart,
    title: 'Emotional Healing & Inner Peace',
    desc: 'Let go of emotional burdens, past hurts, and stagnant energy. Invite a profound and lasting sense of peace and clarity.',
    accent: '#C4897A',
    bg: 'from-[#C4897A] to-[#EAC0B4]',
  },
  {
    icon: Zap,
    title: 'Energy Cleanse & Balance',
    desc: 'Release energetic blocks, clear negative energy from your field, and restore your natural state of inner harmony and flow.',
    accent: '#7DB5B2',
    bg: 'from-[#7DB5B2] to-[#C4897A]',
  },
  {
    icon: Users,
    title: 'Support & Guidance Throughout',
    desc: "You are energetically held, supported, and guided every single day of your 15-day journey — you're never alone in this.",
    accent: '#C4897A',
    bg: 'from-[#C4897A] to-[#2D6B68]',
  },
];

const sessionBenefits = [
  { icon: Zap,      title: 'Energy Healing', desc: 'Clears energy blocks and restores the natural flow of positive energy.' },
  { icon: Brain,    title: 'Mental & Emotional Healing', desc: 'Releases stress, anxiety and emotional wounds for mental clarity and calmness.' },
  { icon: Wind,     title: 'Deep Relaxation', desc: "Promotes deep relaxation and activates the body's self-healing ability." },
  { icon: HandHeart,title: 'Heart Healing', desc: 'Opens the heart chakra and brings love, compassion and forgiveness.' },
  { icon: Flower2,  title: 'Balance & Harmony', desc: 'Balances chakras, aura and emotions for overall well-being and inner peace.' },
  { icon: Compass,  title: 'Spiritual Alignment', desc: 'Enhances spiritual growth and deepens your connection with your higher self.' },
];

const sessionExpectations = [
  'Powerful hands-on energy healing',
  'Chakra balancing and aura cleansing',
  'Emotional release and energetic clearing',
  'Stress relief and deep relaxation',
  'Restored energy, peace and positivity',
  'Personalised healing for your unique needs',
];

const receives = [
  { icon: Sparkles,    text: '15 Days of Distance Reiki Healing' },
  { icon: ShieldCheck, text: 'Daily Energy Cleansing & Protection' },
  { icon: Droplets,    text: 'Emotional & Energetic Balancing' },
  { icon: AlignCenter, text: 'Chakra Alignment & Aura Cleansing' },
  { icon: Flame,       text: 'Healing for Mind, Body & Soul' },
  { icon: Star,        text: 'Positive Energy & Vibrational Support' },
  { icon: Compass,     text: 'Guidance for Inner Peace & Clarity' },
];

const pricingPlans = [
  {
    name: '14-Day Virtual Group Reiki Session',
    price: 444,
    period: 'Group healing program',
    badge: 'Group Program',
    badgeIcon: Users,
    features: [
      'Daily distance Reiki healing sent to the group for 14 days',
      'Chakra balancing & aura cleansing throughout the program',
      'Emotional release & deep energetic clearing',
      'Heal & grow within a supportive group energy field',
      'Guidance for inner peace, clarity & renewal',
    ],
    cta: 'Join the Group Program',
    highlight: true,
  },
  {
    name: 'Individual Live Reiki Session & Breathwork',
    price: 333,
    period: 'Single 1-on-1 session — Chakra Healing',
    badge: '1-on-1 Live',
    badgeIcon: HandHeart,
    features: [
      'Live one-on-one Reiki energy healing session',
      'Breathwork practice for chakra activation & balance',
      'Deep relaxation & nervous system reset',
      'Heart-opening, emotional release & inner calm',
      'Personalised healing for your unique needs',
    ],
    cta: 'Book Individual Session',
    highlight: false,
  },
];

export function ReikiPage() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <SEO
        title="Reiki Healing Sessions"
        description="Virtual Reiki healing with Dr. Faryal — distance energy healing, chakra balancing & aura cleansing. 14-Day Group Reiki Program ($444) or Individual Live Reiki & Breathwork ($333)."
        path="/reiki"
      />

      {/* ─── HERO ────────────────────────────────────────────── */}
      <section className="relative pt-20 overflow-hidden bg-gradient-to-br from-[#E8F4F3] via-[#F5EDE8] to-[#EAF2F1]">
        {/* Glow blobs */}
        <div className="absolute -top-20 -right-20 w-[480px] h-[480px] rounded-full bg-[#7DB5B2]/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#C4897A]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-0 items-center">

            {/* Left — Text */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              className="pb-16 lg:pb-24 space-y-7 lg:pr-12"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2D6B68]/10 border border-[#2D6B68]/20"
              >
                <Sparkles className="w-4 h-4 text-[#2D6B68]" />
                <span className="text-sm font-medium text-[#2D6B68] tracking-wide">
                  Distance Healing · Divine Energy · Deep Transformation
                </span>
              </motion.div>

              {/* Headline */}
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  className="inline-block bg-gradient-to-r from-[#2D6B68] to-[#C4897A] text-white text-sm font-bold tracking-[0.25em] uppercase px-4 py-1.5 rounded-full mb-4"
                >
                  15 Days Program
                </motion.div>
                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.7 }}
                  className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#1A3A38] leading-tight"
                >
                  Virtual
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2D6B68] via-[#7DB5B2] to-[#2D6B68]">
                    Reiki
                  </span>
                  Healing
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.7 }}
                className="text-lg text-[#1A3A38]/60 leading-relaxed max-w-xl"
              >
                A transformative 15-day virtual healing journey. Dr. Faryal channels
                universal life force energy directly to you — balancing your chakras,
                clearing your aura, and restoring your body, mind, and soul.
              </motion.p>

              {/* Stat pills */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.6 }}
                className="flex flex-wrap gap-3"
              >
                {[
                  { val: '15', label: 'Days of Healing' },
                  { val: '7', label: 'Chakras Balanced' },
                  { val: '100%', label: 'Virtual' },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-2xl px-4 py-2 shadow-sm border border-[#2D6B68]/10">
                    <span className="font-bold text-[#2D6B68] text-lg">{s.val}</span>
                    <span className="text-xs text-[#1A3A38]/50">{s.label}</span>
                  </div>
                ))}
              </motion.div>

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
                    Begin Your Journey
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  size="lg"
                  className="border-[#2D6B68]/30 text-[#2D6B68] hover:bg-[#2D6B68]/5 transition-all duration-300 px-8"
                >
                  <a href="#benefits">See What's Included</a>
                </Button>
              </motion.div>
            </motion.div>

            {/* Right — Image */}
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 0.25 }}
              className="relative flex justify-center items-end pb-8 lg:pb-0"
            >
              {/* Main pamphlet */}
              <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl shadow-[#2D6B68]/20 w-full max-w-[400px]">
                <ImageWithFallback
                  src={reikiImage}
                  alt="15 Days Virtual Reiki Healing — HealwithDrFaryal"
                  className="w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A3A38]/20 via-transparent to-transparent" />
              </div>

              {/* Floating pill — top left of image */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-6 -left-6 bg-white rounded-2xl px-4 py-3 shadow-xl border border-[#2D6B68]/10 z-20"
              >
                <div className="text-xs text-[#1A3A38]/50">Program Type</div>
                <div className="font-bold text-[#2D6B68] text-sm">Distance Reiki</div>
              </motion.div>

              {/* Floating pill — middle right */}
              <motion.div
                animate={{ y: [0, 9, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-[40%] -right-6 bg-white rounded-2xl px-4 py-3 shadow-xl border border-[#C4897A]/10 z-20"
              >
                <div className="text-xs text-[#1A3A38]/50">Duration</div>
                <div className="font-bold text-[#C4897A] text-sm">15 Days Daily</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TAGLINE STRIP ───────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-[#1A3A38] py-6 text-center"
      >
        <p className="font-serif text-lg sm:text-xl text-[#7DB5B2] tracking-[0.15em]">
          ✦ &nbsp; Healing knows no distance — energy connects us all &nbsp; ✦
        </p>
      </motion.div>

      {/* ─── 6 BENEFITS (horizontal rows of 2) ──────────────── */}
      <section id="benefits" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-5">
              What This Healing Offers
            </h2>
            <p className="text-[#1A3A38]/50 max-w-2xl mx-auto text-lg">
              Six dimensions of transformation, delivered daily across your 15-day virtual healing journey.
            </p>
          </motion.div>

          {/* 3 rows × 2 columns — horizontal feature pairs */}
          <div className="space-y-5">
            {[0, 1, 2].map((rowIdx) => (
              <div key={rowIdx} className="grid md:grid-cols-2 gap-5">
                {benefits.slice(rowIdx * 2, rowIdx * 2 + 2).map((b, colIdx) => (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: (rowIdx * 2 + colIdx) * 0.07, duration: 0.55 }}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    className="group flex items-start gap-5 p-6 rounded-2xl border border-[#2D6B68]/8 hover:border-[#2D6B68]/20 hover:shadow-lg hover:shadow-[#2D6B68]/8 bg-[#F5EDE8]/40 hover:bg-white transition-all duration-300"
                  >
                    <div className={`shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br ${b.bg} flex items-center justify-center shadow-md group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}
                      style={{ boxShadow: `0 8px 20px ${b.accent}30` }}
                    >
                      <b.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-serif text-lg text-[#1A3A38] mb-2">{b.title}</h3>
                      <p className="text-sm text-[#1A3A38]/60 leading-relaxed">{b.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WHAT YOU RECEIVE ────────────────────────────────── */}
      <section className="py-24 bg-[#F5EDE8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Left — Unsplash image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl shadow-[#2D6B68]/15">
                <ImageWithFallback
                  src={reikiPageImage}
                  alt="Reiki energy healing meditation"
                  className="w-full h-[520px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#1A3A38]/30 to-transparent" />
              </div>
              {/* Overlay label */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 -right-5 bg-white rounded-2xl px-6 py-4 shadow-xl border border-[#2D6B68]/10"
              >
                <div className="text-xs text-[#1A3A38]/50 mb-1">Included in your package</div>
                <div className="font-bold text-[#2D6B68] text-base">7 Healing Elements</div>
              </motion.div>
            </motion.div>

            {/* Right — Receive list inside dark card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              <div className="bg-[#1A3A38] rounded-3xl p-8 shadow-2xl shadow-[#1A3A38]/30">
                <div className="mb-7">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#7DB5B2]/15 border border-[#7DB5B2]/20 mb-4">
                    <Sparkles className="w-3.5 h-3.5 text-[#7DB5B2]" />
                    <span className="text-xs font-semibold text-[#7DB5B2] tracking-wide uppercase">What You Will Receive</span>
                  </div>
                  <h2 className="font-serif text-3xl text-white leading-snug">
                    Your Complete{' '}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#7DB5B2] to-[#EAC0B4]">
                      Healing Package
                    </span>
                  </h2>
                </div>

                <div className="space-y-3">
                  {receives.map((r, i) => (
                    <motion.div
                      key={r.text}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08, duration: 0.45 }}
                      className="flex items-center gap-4 bg-white/5 hover:bg-white/10 rounded-xl px-4 py-3 transition-colors duration-200"
                    >
                      {/* Chakra-inspired gradient dot */}
                      <div
                        className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, hsl(${i * 40 + 160}, 50%, 50%), hsl(${i * 40 + 200}, 55%, 60%))`,
                        }}
                      >
                        <r.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-white/80 text-sm font-medium">{r.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ─── INDIVIDUAL REIKI SESSIONS ───────────────────────── */}
      <section className="relative py-24 bg-gradient-to-b from-white via-[#F5EDE8]/60 to-white overflow-hidden">
        <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#C4897A]/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#2D6B68]/8 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Section intro */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C4897A]/10 border border-[#C4897A]/20 mb-5">
              <HandHeart className="w-4 h-4 text-[#C4897A]" />
              <span className="text-sm font-semibold text-[#C4897A] tracking-wide uppercase">Prefer One-on-One?</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-4">
              Individual Reiki Sessions
            </h2>
            <div className="flex items-center justify-center gap-3 text-sm font-semibold tracking-[0.2em] uppercase text-[#2D6B68]">
              <span>Heal</span><span className="w-1 h-1 rounded-full bg-[#2D6B68]/40" />
              <span>Balance</span><span className="w-1 h-1 rounded-full bg-[#2D6B68]/40" />
              <span>Restore</span><span className="w-1 h-1 rounded-full bg-[#2D6B68]/40" />
              <span>Renew</span>
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 items-start">

            {/* Left — pamphlet image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5 relative flex justify-center"
            >
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-[#C4897A]/20 max-w-[380px] w-full">
                <ImageWithFallback
                  src={reikiSessionsImage}
                  alt="Individual Reiki Sessions — Heal, Balance, Restore, Renew"
                  className="w-full object-cover object-top"
                />
              </div>
              {/* Floating quote badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 left-2 sm:left-6 bg-white rounded-2xl px-5 py-4 shadow-xl border border-[#C4897A]/10 max-w-[250px]"
              >
                <p className="text-xs text-[#1A3A38]/70 italic leading-relaxed">
                  "You deserve to feel light, healed and aligned."
                </p>
              </motion.div>
            </motion.div>

            {/* Right — benefits + what to expect */}
            <div className="lg:col-span-7 space-y-10 pt-2">

              {/* Pure energy tagline */}
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-serif text-xl text-[#1A3A38]/50 italic"
              >
                "Pure energy. Divine healing. Inner transformation."
              </motion.p>

              {/* Benefits grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                {sessionBenefits.map((b, i) => (
                  <motion.div
                    key={b.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.45 }}
                    whileHover={{ y: -4 }}
                    className="flex items-start gap-3 bg-white rounded-2xl p-5 border border-[#2D6B68]/8 hover:border-[#C4897A]/25 hover:shadow-lg hover:shadow-[#C4897A]/8 transition-all duration-300"
                  >
                    <div className="shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-[#C4897A] to-[#EAC0B4] flex items-center justify-center shadow-sm">
                      <b.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-serif text-base text-[#1A3A38] mb-1">{b.title}</h3>
                      <p className="text-xs text-[#1A3A38]/55 leading-relaxed">{b.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* What to expect */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-[#1A3A38] rounded-2xl p-7"
              >
                <h3 className="font-serif text-lg text-white mb-4">What to Expect in Your Session</h3>
                <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {sessionExpectations.map((item, i) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.06, duration: 0.4 }}
                      className="flex items-center gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#7DB5B2] shrink-0" />
                      <span className="text-sm text-white/75">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-[#1A3A38] font-semibold hover:shadow-xl hover:shadow-[#C4897A]/30 hover:scale-105 transition-all duration-300 px-8"
                >
                  <Link to="/contact">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Book an Individual Session
                  </Link>
                </Button>
              </motion.div>
            </div>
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
                Reiki Healing Path
              </span>
            </h2>
            <p className="text-[#1A3A38]/50 max-w-2xl mx-auto text-lg">
              Join a transformative group healing program, or book a focused live
              one-on-one session for chakra healing.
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
                    : 'bg-gradient-to-br from-[#EAC0B4]/70 via-[#EAC0B4]/25 to-white border-2 border-[#C4897A]/30 shadow-lg shadow-[#C4897A]/10'
                }`}
              >
                {plan.badge && (
                  <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-lg flex items-center gap-1.5 whitespace-nowrap ${
                    plan.highlight
                      ? 'bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-[#1A3A38]'
                      : 'bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] text-white'
                  }`}>
                    <plan.badgeIcon className="w-3.5 h-3.5" />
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
                      <CheckCircle2 className={`w-5 h-5 mt-0.5 shrink-0 ${plan.highlight ? 'text-[#7DB5B2]' : 'text-[#C4897A]'}`} />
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
                      : 'w-full bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-[#1A3A38] font-semibold hover:shadow-xl hover:shadow-[#C4897A]/30 hover:scale-105 transition-all duration-300'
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
