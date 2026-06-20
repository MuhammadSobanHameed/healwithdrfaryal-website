import { motion } from 'motion/react';
import {
  Compass, Sparkles, Wind, Heart, Star, Zap,
  Eye, Waves, Brain, Lightbulb, Sunrise, CheckCircle2, Crown
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Link as RouterLink } from 'react-router';
import spiritualImage from '../../imports/spirtual_image.jpeg';
import { SEO } from '../components/SEO';

const sessionComponents = [
  {
    icon: Compass,
    title: 'Intuitive Guidance',
    desc: 'Receive compassionate insight into the challenges, patterns, and opportunities currently influencing your life. This guidance helps illuminate areas that may be seeking healing, awareness, or transformation.',
    gradient: 'from-[#2D6B68] to-[#7DB5B2]',
  },
  {
    icon: Zap,
    title: 'Energy Clearing & Balancing',
    desc: 'Energetic blockages can contribute to feelings of stagnation, overwhelm, or disconnection. Gentle energy work helps restore balance, promote emotional release, and support overall well-being.',
    gradient: 'from-[#7DB5B2] to-[#C4897A]',
  },
  {
    icon: Heart,
    title: 'Spiritual Counselling',
    desc: 'Explore life\'s challenges through a spiritual lens while gaining practical tools to navigate personal growth, relationships, purpose, and self-discovery.',
    gradient: 'from-[#C4897A] to-[#EAC0B4]',
  },
  {
    icon: Wind,
    title: 'Inner Child & Emotional Healing',
    desc: 'Address unresolved emotional experiences that may be impacting your confidence, relationships, self-worth, or ability to move forward.',
    gradient: 'from-[#2D6B68] to-[#1A3A38]',
  },
  {
    icon: Waves,
    title: 'Meditation & Mindfulness',
    desc: 'Learn grounding and centering techniques that help strengthen your connection with your inner wisdom and support long-term spiritual growth.',
    gradient: 'from-[#7DB5B2] to-[#2D6B68]',
  },
  {
    icon: Star,
    title: 'Personalised Spiritual Practices',
    desc: 'Receive tailored recommendations and practices designed to help you continue your healing journey beyond the session.',
    gradient: 'from-[#C4897A] to-[#2D6B68]',
  },
];

const benefits = [
  { icon: Eye,       title: 'Greater Clarity',         desc: 'Gain a deeper understanding of yourself, your values, and the direction your life is calling you toward.' },
  { icon: Waves,     title: 'Inner Peace',              desc: 'Release emotional burdens and cultivate a stronger sense of calm, trust, and emotional balance.' },
  { icon: Brain,     title: 'Enhanced Self-Awareness',  desc: 'Recognize limiting patterns, unconscious beliefs, and behaviors that may be holding you back.' },
  { icon: Lightbulb, title: 'Stronger Intuition',       desc: 'Develop confidence in your inner guidance and decision-making abilities.' },
  { icon: Heart,     title: 'Emotional Healing',        desc: 'Process and release emotional wounds that may be affecting your relationships, self-esteem, and overall well-being.' },
  { icon: Sunrise,   title: 'Renewed Sense of Purpose', desc: 'Reconnect with what brings meaning, fulfillment, and authenticity to your life.' },
  { icon: Sparkles,  title: 'Spiritual Growth',         desc: 'Deepen your connection with your spiritual path, practices, and personal understanding of the sacred.' },
];

const seekingList = [
  'Feeling disconnected from themselves or their purpose',
  'Repeating life patterns that no longer serve them',
  'Emotional heaviness without a clear explanation',
  'Difficulty making important life decisions',
  'Lack of clarity, motivation, or direction',
  'Spiritual awakening or personal transformation',
  'Desire for deeper self-understanding and inner peace',
  'A sense that there is "something more" calling them forward',
];

const planFeatures = [
  'Single Consultation Session',
  'Face Reading & Current Energy Reading Session',
  '14 Days of Distance Reiki Healing',
  '8 Hypnotherapy Sessions',
  'Weekly Breathwork & Guided Meditation Homework',
  '4 Reiki Sessions for Chakra & Spiritual Cleansing',
  'Ongoing Follow-Ups (via Text)',
];

export function SpiritualPage() {
  return (
    <div className="pt-20 min-h-screen bg-white">
      <SEO
        title="Spiritual Healing & Two Months Healing Plan"
        description="Soul-level spiritual healing with Dr. Faryal — intuitive guidance, energy clearing & spiritual counselling. Explore the comprehensive Two Months Healing Plan: $1,888 for a full Mental, Physical & Spiritual Reset."
        path="/spiritual"
      />

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F5EDE8] via-[#EAC0B4]/15 to-[#E8F4F3]">
        {/* dot grid */}
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle, #2D6B68 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-7"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-sm border border-[#C4897A]/30">
                <Compass className="w-4 h-4 text-[#2D6B68]" />
                <span className="text-sm text-[#2D6B68] tracking-wide">Soul-Level Alignment</span>
              </div>

              <h1 className="font-serif text-5xl sm:text-6xl text-[#1A3A38] leading-tight">
                Reconnect With
                <span className="block bg-gradient-to-r from-[#2D6B68] via-[#7DB5B2] to-[#C4897A] bg-clip-text text-transparent pb-1">
                  the Wisdom of Your Soul
                </span>
              </h1>

              <p className="text-lg text-[#1A3A38]/70 leading-relaxed max-w-xl">
                In the noise of daily life, it is easy to become disconnected from your inner truth.
                Soul-Level Alignment is a deeply transformative healing experience designed to help
                you reconnect with the wisdom, purpose, and guidance that already exist within you.
              </p>

              <p className="text-base text-[#1A3A38]/60 leading-relaxed italic max-w-xl border-l-4 border-[#C4897A]/40 pl-5">
                "This work is not about becoming someone new — it is about remembering who you truly are."
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="bg-gradient-to-r from-[#2D6B68] to-[#C4897A] hover:shadow-xl hover:shadow-[#2D6B68]/30 transition-all px-8"
                >
                  <RouterLink to="/contact">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Book a Session
                  </RouterLink>
                </Button>
              </div>

              {/* stat pills */}
              <div className="flex flex-wrap gap-3 pt-1">
                {['Heal', 'Realign', 'Renew'].map(tag => (
                  <span key={tag} className="px-4 py-1.5 rounded-full bg-[#2D6B68]/10 text-[#2D6B68] text-sm font-semibold tracking-widest uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Right — pamphlet image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <div className="relative max-w-[420px] w-full rounded-3xl overflow-hidden shadow-2xl shadow-[#2D6B68]/20">
                <img src={spiritualImage} alt="2 Months Self Healing Plan" className="w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A3A38]/10 via-transparent to-transparent" />
                <div className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-[#C4897A]" />
                <div className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-[#C4897A]" />
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-5 left-4 bg-white rounded-2xl px-5 py-3 shadow-xl border border-[#C4897A]/20"
              >
                <div className="text-xs text-[#1A3A38]/50">Dr. Faryal</div>
                <div className="font-bold text-[#2D6B68] text-sm">Soul Healing Guide</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── 2-MONTH PLAN HIGHLIGHT ───────────────────── */}
      <section className="relative bg-[#1A3A38] py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle, #7DB5B2 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-[#7DB5B2] text-sm tracking-[0.25em] uppercase font-semibold mb-3">The Plan</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-white mb-3">
              2 Months Self Healing Plan
            </h2>
            <p className="text-white/50 tracking-widest uppercase text-xs">Heal · Realign · Renew</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                num: '8',
                label: 'Hypnotherapy Sessions',
                desc: 'Release limiting beliefs, heal subconscious patterns and create lasting transformation from within.',
                accent: '#7DB5B2',
              },
              {
                num: '14',
                label: 'Day Distance Reiki Session',
                desc: 'Daily energy healing sent to you to cleanse, recharge and restore your body, mind and soul.',
                accent: '#C4897A',
              },
              {
                num: '∞',
                label: 'Affirmations + Guided Breath Work',
                desc: 'Powerful affirmations to reprogram your mind and guided breath work to calm your nervous system, reduce stress and elevate your energy.',
                accent: '#EAC0B4',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -4 }}
                className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/8 transition-all"
              >
                <div className="font-serif text-6xl mb-1" style={{ color: item.accent }}>{item.num}</div>
                <div className="font-semibold text-white text-lg mb-3">{item.label}</div>
                <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                <div className="absolute top-0 left-0 w-full h-0.5 rounded-t-3xl" style={{ background: `linear-gradient(90deg, ${item.accent}, transparent)` }} />
              </motion.div>
            ))}
          </div>

          {/* What You Will Experience + Journey Towards */}
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 rounded-3xl p-8 border border-white/10"
            >
              <p className="text-[#7DB5B2] text-xs tracking-[0.2em] uppercase font-bold mb-5">What You Will Experience</p>
              <div className="flex flex-wrap gap-2">
                {['Emotional Healing', 'Inner Peace', 'Mental Clarity', 'Energy Balance', 'Self Love', 'Spiritual Growth'].map(tag => (
                  <span key={tag} className="px-3 py-1.5 rounded-full bg-[#7DB5B2]/15 text-[#7DB5B2] text-sm font-medium border border-[#7DB5B2]/20">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 rounded-3xl p-8 border border-white/10"
            >
              <p className="text-[#C4897A] text-xs tracking-[0.2em] uppercase font-bold mb-5">Your Journey Towards</p>
              <div className="space-y-3">
                {['A Healed You', 'A Peaceful Mind', 'A Stronger Soul', 'A Brighter Future'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C4897A]" />
                    <span className="text-white/80 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-white/40 font-serif text-lg italic mt-10 tracking-wide"
          >
            "2 Months of Healing. A Lifetime of Transformation."
          </motion.p>
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────── */}
      <section id="pricing" className="relative py-24 bg-[#F5EDE8] overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-[#7DB5B2]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[#C4897A]/15 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2D6B68]/10 mb-4">
              <Sparkles className="w-4 h-4 text-[#2D6B68]" />
              <span className="text-sm font-semibold text-[#2D6B68] tracking-wide uppercase">Investment in Yourself</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-3">
              Two Months
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#2D6B68] to-[#C4897A]">
                Healing Plan
              </span>
            </h2>
            <p className="text-[#1A3A38]/50 max-w-xl mx-auto text-lg">
              Goal: Mental, Physical &amp; Spiritual Reset
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#1A3A38] via-[#2D6B68] to-[#1A3A38] text-white shadow-2xl shadow-[#2D6B68]/30"
          >
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase shadow-lg flex items-center gap-1.5 whitespace-nowrap bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-[#1A3A38]">
              <Crown className="w-3.5 h-3.5" />
              Most Transformative
            </div>

            <div className="text-center mb-8 mt-2">
              <div className="flex items-end justify-center gap-3">
                <span className="font-serif text-6xl">$1,888</span>
                <span className="text-2xl line-through text-white/40 mb-2">$2,500</span>
              </div>
              <p className="text-white/60 text-sm mt-2">One-time investment · 2-month healing journey</p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {planFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-3 bg-white/5 rounded-2xl px-4 py-3.5 border border-white/8">
                  <CheckCircle2 className="w-5 h-5 text-[#7DB5B2] shrink-0 mt-0.5" />
                  <span className="text-sm text-white/85 leading-relaxed">{feature}</span>
                </div>
              ))}
            </div>

            <div className="text-center">
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-[#C4897A] to-[#EAC0B4] text-[#1A3A38] font-semibold hover:shadow-xl hover:shadow-[#C4897A]/30 hover:scale-105 transition-all duration-300 px-10"
              >
                <RouterLink to="/contact">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Begin This Plan
                </RouterLink>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── WHAT IS SOUL-LEVEL ALIGNMENT ─────────────── */}
      <section className="py-20 bg-[#F5EDE8]/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EAC0B4]/40 border border-[#C4897A]/30 mb-5">
                <Sparkles className="w-4 h-4 text-[#C4897A]" />
                <span className="text-sm text-[#2D6B68]">Understanding the Work</span>
              </div>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-6 leading-tight">
                What Is
                <span className="block bg-gradient-to-r from-[#2D6B68] to-[#C4897A] bg-clip-text text-transparent pb-1">
                  Soul-Level Alignment?
                </span>
              </h2>
              <div className="space-y-4 text-[#1A3A38]/75 leading-relaxed">
                <p>
                  Soul-Level Alignment is a holistic spiritual healing process that focuses on restoring
                  balance within your energetic and emotional systems. When your soul, mind, emotions,
                  and actions are aligned, life often feels more meaningful, peaceful, and effortless.
                </p>
                <p>
                  Through guided healing and reflection, these sessions help uncover the root causes of
                  imbalance and support a return to inner harmony.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-3xl p-8 shadow-lg border border-[#C4897A]/15"
            >
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#C4897A] mb-5">Many people seek this when they experience</p>
              <div className="space-y-3">
                {seekingList.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#2D6B68] to-[#7DB5B2] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>
                    <span className="text-sm text-[#1A3A38]/75 leading-relaxed">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── HOW WE WORK TOGETHER ─────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-4">
              How We Work
              <span className="block bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] bg-clip-text text-transparent pb-1">
                Together
              </span>
            </h2>
            <p className="text-[#1A3A38]/65 max-w-xl mx-auto leading-relaxed">
              Each session is personalized to your unique journey. No two sessions are exactly alike
              because every individual carries a different story, energy, and life path.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sessionComponents.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="group relative bg-white rounded-3xl p-7 border border-[#C4897A]/15 shadow-sm hover:shadow-xl hover:shadow-[#2D6B68]/8 transition-all duration-300"
              >
                {/* number watermark */}
                <span className="absolute top-4 right-5 font-serif text-7xl font-bold text-[#2D6B68]/5 select-none pointer-events-none leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-5 shadow-md`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-xl text-[#1A3A38] mb-3">{item.title}</h3>
                <p className="text-sm text-[#1A3A38]/65 leading-relaxed">{item.desc}</p>
                <div className={`absolute bottom-0 left-0 w-full h-0.5 rounded-b-3xl bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ─────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-b from-[#F5EDE8]/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1A3A38] mb-4">
              Benefits of
              <span className="block bg-gradient-to-r from-[#C4897A] to-[#2D6B68] bg-clip-text text-transparent pb-1">
                Soul-Level Alignment
              </span>
            </h2>
            <p className="text-[#1A3A38]/60 max-w-lg mx-auto">Clients often report experiencing these profound shifts</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 border border-[#C4897A]/15 shadow-sm hover:shadow-lg hover:shadow-[#2D6B68]/8 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2D6B68]/10 to-[#C4897A]/10 flex items-center justify-center mx-auto mb-4">
                  <b.icon className="w-5 h-5 text-[#2D6B68]" />
                </div>
                <h4 className="font-serif text-base text-[#1A3A38] mb-2">{b.title}</h4>
                <p className="text-xs text-[#1A3A38]/60 leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO IS THIS FOR ──────────────────────────── */}
      <section className="py-20 bg-[#1A3A38]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="font-serif text-4xl sm:text-5xl text-white mb-4">
              Who Is This For?
            </h2>
            <p className="text-white/55 leading-relaxed">
              No prior spiritual experience is required. These sessions meet you exactly where you are.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-3 text-left">
            {[
              'Feel disconnected from their purpose or direction',
              'Are navigating major life transitions',
              'Desire deeper spiritual connection and understanding',
              'Feel emotionally stuck or overwhelmed',
              'Are experiencing burnout or chronic stress',
              'Want to cultivate greater self-awareness and healing',
              'Seek a more meaningful and aligned way of living',
              'Are committed to personal growth and transformation',
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-start gap-3 bg-white/5 border border-white/8 rounded-2xl px-5 py-4"
              >
                <CheckCircle2 className="w-5 h-5 text-[#7DB5B2] flex-shrink-0 mt-0.5" />
                <span className="text-white/75 text-sm leading-relaxed">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="py-14 bg-white text-center">
        <Button
          asChild
          size="lg"
          className="bg-gradient-to-r from-[#2D6B68] to-[#C4897A] text-white hover:shadow-xl hover:shadow-[#2D6B68]/30 hover:scale-105 transition-all duration-300 px-10"
        >
          <RouterLink to="/contact">
            <Sparkles className="w-4 h-4 mr-2" />
            Contact Us
          </RouterLink>
        </Button>
      </section>

    </div>
  );
}
