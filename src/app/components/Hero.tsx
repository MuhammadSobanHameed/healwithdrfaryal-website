import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Sparkles, ChevronDown, Globe } from 'lucide-react';
import { Link as RouterLink } from 'react-router';
import { CountUp } from './CountUp';
import heroImage from '../../imports/iamge-cropped.png';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F5EDE8] via-[#EAC0B4]/20 to-[#7DB5B2]/10" />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gradient-to-br from-[#C4897A]/20 to-[#7DB5B2]/20"
            style={{
              width: Math.random() * 100 + 50,
              height: Math.random() * 100 + 50,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.5, 0.2],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Small Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-[#C4897A]/30"
            >
              <Sparkles className="w-4 h-4 text-[#C4897A]" />
              <span className="text-sm text-[#2D6B68]">Transformational Healing Awaits</span>
            </motion.div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-[#1A3A38] leading-tight">
                {['Reconnect.', 'Heal.', 'Transform.'].map((word, i) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 28, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.7, delay: 0.3 + i * 0.18, ease: 'easeOut' }}
                    className={`block ${
                      i === 1
                        ? 'bg-gradient-to-r from-[#2D6B68] via-[#7DB5B2] to-[#C4897A] bg-clip-text text-transparent animate-gradient-x'
                        : ''
                    }`}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex items-center gap-3"
              >
                <div className="h-px w-12 bg-gradient-to-r from-[#C4897A] to-transparent" />
                <h2 className="font-serif text-3xl sm:text-4xl text-[#2D6B68]">
                  HealwithDrFaryal
                </h2>
              </motion.div>
            </div>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-[#1A3A38]/80 leading-relaxed max-w-xl"
            >
              A deeply intuitive healing journey designed to help you reconnect with yourself through
              <span className="text-[#2D6B68] font-medium"> Hypnotherapy, Reiki Healing, Energy Reading, Guided Meditation, Breath Work</span>
              & other transformational practices.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                asChild
                size="lg"
                className="btn-shimmer bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] hover:shadow-xl hover:shadow-[#2D6B68]/30 hover:scale-[1.03] transition-all text-base px-8 py-6"
              >
                <RouterLink to="/contact">Book Consultation</RouterLink>
              </Button>
              <Button
                onClick={() => scrollToSection('services')}
                size="lg"
                variant="outline"
                className="border-2 border-[#C4897A] text-[#2D6B68] hover:bg-[#C4897A]/10 text-base px-8 py-6"
              >
                Begin Your Journey
              </Button>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-8 pt-4"
            >
              <div>
                <div className="text-2xl font-serif text-[#2D6B68]"><CountUp end={500} suffix="+" /></div>
                <div className="text-sm text-[#1A3A38]/60">Lives Transformed</div>
              </div>
              <div className="h-12 w-px bg-[#C4897A]/30" />
              <div>
                <div className="text-2xl font-serif text-[#2D6B68]"><CountUp end={15} suffix="+" /></div>
                <div className="text-sm text-[#1A3A38]/60">Years Experience</div>
              </div>
              <div className="h-12 w-px bg-[#C4897A]/30" />
              <div>
                <div className="text-2xl font-serif text-[#2D6B68]"><CountUp end={98} suffix="%" /></div>
                <div className="text-sm text-[#1A3A38]/60">Client Satisfaction</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            {/* Breathing aura behind the image */}
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-[#C4897A]/30 via-[#EAC0B4]/20 to-[#7DB5B2]/30 blur-2xl"
            />

            {/* Gentle floating motion */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-[#2D6B68]/20">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#C4897A]/20 via-transparent to-[#7DB5B2]/20 z-10" />

                <img
                  src={heroImage}
                  alt="Dr. Faryal — Spiritual Healer"
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>

              {/* Floating info badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -bottom-5 left-4 sm:left-8 bg-white/90 backdrop-blur-md rounded-2xl px-5 py-3 shadow-xl border border-[#C4897A]/20 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2D6B68] to-[#7DB5B2] flex items-center justify-center flex-shrink-0">
                  <Globe className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#2D6B68]">Virtual Sessions</div>
                  <div className="text-xs text-[#1A3A38]/60">Available worldwide</div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => scrollToSection('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        aria-label="Scroll to explore"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-1.5 text-[#2D6B68]/60 hover:text-[#2D6B68] transition-colors"
      >
        <span className="text-[11px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.span>
      </motion.button>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-24">
        <svg className="w-full h-full" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <path
            d="M0,50 Q300,20 600,50 T1200,50 L1200,100 L0,100 Z"
            fill="white"
            opacity="0.5"
          />
        </svg>
      </div>
    </section>
  );
}
