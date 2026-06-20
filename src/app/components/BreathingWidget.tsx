import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link as RouterLink } from 'react-router';
import { Sparkles, Play, Pause, Volume2, VolumeX } from 'lucide-react';

const PHASES = [
  { label: 'Breathe In', hint: 'through your nose', duration: 4, scale: 1 },
  { label: 'Hold', hint: 'stay present', duration: 5, scale: 1 },
  { label: 'Breathe Out', hint: 'slowly release', duration: 6, scale: 0.62 },
] as const;

export function BreathingWidget() {
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [secondsInPhase, setSecondsInPhase] = useState(0);
  const [voiceOn, setVoiceOn] = useState(true);
  const voiceOnRef = useRef(voiceOn);
  voiceOnRef.current = voiceOn;

  const speak = (text: string) => {
    if (!voiceOnRef.current || typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 0.85;
    window.speechSynthesis.speak(utterance);
  };

  // Announce the phase name whenever it changes
  useEffect(() => {
    if (!playing) return;
    speak(PHASES[phase].label);
  }, [playing, phase]);

  // Count the seconds passed within the current phase, out loud, then move to the next phase
  useEffect(() => {
    if (!playing) return;
    const duration = PHASES[phase].duration;
    if (secondsInPhase >= duration) {
      const next = (phase + 1) % PHASES.length;
      setPhase(next);
      setSecondsInPhase(0);
      if (next === 0) setCycles((c) => c + 1);
      return;
    }
    const timer = setTimeout(() => {
      const nextCount = secondsInPhase + 1;
      setSecondsInPhase(nextCount);
      speak(String(nextCount));
    }, 1000);
    return () => clearTimeout(timer);
  }, [playing, phase, secondsInPhase]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
    };
  }, []);

  const start = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
    setPhase(0);
    setCycles(0);
    setSecondsInPhase(0);
    setPlaying(true);
  };

  const stop = () => {
    setPlaying(false);
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
  };

  return (
    <section id="breathe" className="relative py-24 overflow-hidden">
      {/* Deep calm background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F2220] via-[#1A3A38] to-[#2D6B68]" />

      {/* Soft floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(14)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-[#7DB5B2]"
            style={{
              width: 4 + (i % 4) * 2,
              height: 4 + (i % 4) * 2,
              left: `${(i * 73) % 100}%`,
              top: `${(i * 37) % 100}%`,
            }}
            animate={{ opacity: [0.05, 0.45, 0.05], y: [0, -24, 0] }}
            transition={{ duration: 6 + (i % 5), repeat: Infinity, ease: 'easeInOut', delay: i * 0.55 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-[#7DB5B2]/30 mb-4">
            <Sparkles className="w-4 h-4 text-[#EAC0B4]" />
            <span className="text-sm text-[#7DB5B2]">A Moment of Calm</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#F5EDE8] mb-4">
            Take a Breath
            <span className="block bg-gradient-to-r from-[#7DB5B2] to-[#EAC0B4] bg-clip-text text-transparent pb-2">
              With Me
            </span>
          </h2>
          <p className="text-lg text-[#F5EDE8]/60 max-w-xl mx-auto mb-14">
            Experience a small taste of the calm that healing brings. Press begin and
            let the circle guide your breath.
          </p>
        </motion.div>

        {/* Breathing circle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto mb-12"
        >
          {/* Rotating dashed ring */}
          <div className="absolute -inset-5 rounded-full border-2 border-dashed border-[#7DB5B2]/25 animate-spin-slow" />

          {/* Outer glow */}
          <motion.div
            animate={
              playing
                ? { scale: PHASES[phase].scale * 1.15, opacity: 0.5 }
                : { scale: [0.9, 0.98, 0.9], opacity: [0.3, 0.45, 0.3] }
            }
            transition={
              playing
                ? { duration: PHASES[phase].duration, ease: 'easeInOut' }
                : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute inset-0 rounded-full bg-gradient-to-br from-[#7DB5B2]/50 to-[#EAC0B4]/40 blur-2xl"
          />

          {/* Main breathing circle */}
          <motion.div
            animate={
              playing
                ? { scale: PHASES[phase].scale }
                : { scale: [0.78, 0.84, 0.78] }
            }
            transition={
              playing
                ? { duration: PHASES[phase].duration, ease: 'easeInOut' }
                : { duration: 5, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute inset-0 rounded-full bg-gradient-to-br from-[#2D6B68] via-[#7DB5B2] to-[#EAC0B4] shadow-2xl shadow-[#7DB5B2]/30 flex items-center justify-center"
          >
            <div className="absolute inset-[6px] rounded-full border border-white/25" />
            <AnimatePresence mode="wait">
              <motion.div
                key={playing ? PHASES[phase].label : 'idle'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="text-center px-6"
              >
                {playing ? (
                  <>
                    <div className="font-serif text-2xl sm:text-3xl text-white drop-shadow-sm">
                      {PHASES[phase].label}
                    </div>
                    <div className="text-sm text-white/75 mt-1">{PHASES[phase].hint}</div>
                    <div className="font-serif text-4xl text-white mt-3 tabular-nums h-10">
                      {secondsInPhase > 0 ? secondsInPhase : ''}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="font-serif text-2xl sm:text-3xl text-white drop-shadow-sm">
                      Find Stillness
                    </div>
                    <div className="text-sm text-white/75 mt-1">4 · 5 · 6 breathing</div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-center gap-3">
          <button
            onClick={playing ? stop : start}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-[#7DB5B2]/40 text-[#F5EDE8] transition-all hover:scale-105"
          >
            {playing ? (
              <>
                <Pause className="w-4 h-4" /> Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4" /> Begin Breathing
              </>
            )}
          </button>
          <button
            onClick={() => setVoiceOn((v) => !v)}
            aria-label={voiceOn ? 'Mute voice guidance' : 'Unmute voice guidance'}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-[#7DB5B2]/40 text-[#F5EDE8] transition-all hover:scale-105"
          >
            {voiceOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          </div>

          <AnimatePresence>
            {cycles > 0 && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-sm text-[#7DB5B2]"
              >
                {cycles} mindful {cycles === 1 ? 'breath' : 'breaths'} completed ✨
              </motion.p>
            )}
          </AnimatePresence>

          <p className="text-[#F5EDE8]/50 text-sm">
            Imagine an hour of this, guided personally by Dr. Faryal —{' '}
            <RouterLink
              to="/contact"
              className="text-[#EAC0B4] underline underline-offset-4 hover:text-white transition-colors"
            >
              book your session
            </RouterLink>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
