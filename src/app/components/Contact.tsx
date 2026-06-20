import { motion } from 'motion/react';
import { Mail, MapPin, Clock, Send, Sparkles, CheckCircle2, Loader2, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { useState } from 'react';

const WEB3FORMS_KEY = '42771e74-a132-46c7-bed3-b9b91372a64e';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    interest: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Healing Inquiry from ${formData.name}`,
          from_name: 'HealwithDrFaryal Website',
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service_interest: formData.interest,
          message: formData.message,
        }),
      });

      const result = await res.json();

      if (result.success) {
        setSubmitted(true);
        setFormData({ name: '', email: '', phone: '', message: '', interest: '' });
      } else {
        setError('Something went wrong. Please try again or email us directly.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'healwithdrfaryal@gmail.com',
      link: 'mailto:healwithdrfaryal@gmail.com'
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Virtual Only',
      link: null
    },
    {
      icon: Clock,
      title: 'Hours',
      value: '24/7',
      link: null
    }
  ];

  return (
    <section id="contact" className="relative py-24 overflow-x-hidden bg-gradient-to-b from-white via-[#F5EDE8] to-[#EAC0B4]/20">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 rounded-full bg-gradient-to-br from-[#7DB5B2]/40 to-transparent blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-gradient-to-br from-[#C4897A]/40 to-transparent blur-3xl" />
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-[#C4897A]/30 mb-4">
            <Sparkles className="w-4 h-4 text-[#C4897A]" />
            <span className="text-sm text-[#2D6B68]">Get Started</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A3A38] mb-4">
            Begin Your
            <span className="block bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] bg-clip-text text-transparent pb-2">
              Healing Journey Today
            </span>
          </h2>
          <p className="text-lg text-[#1A3A38]/70 max-w-2xl mx-auto">
            Reach out and Dr. Faryal will personally get back to you
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-xl border border-[#C4897A]/20 min-h-[480px] flex flex-col justify-center">

              {submitted ? (
                /* ── Success state ── */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center space-y-5 py-8"
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2D6B68] to-[#7DB5B2] flex items-center justify-center mx-auto shadow-xl">
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-serif text-3xl text-[#2D6B68]">Message Received!</h3>
                  <p className="text-[#1A3A38]/70 leading-relaxed max-w-sm mx-auto">
                    Thank you for reaching out. Dr. Faryal will personally review your message and get back to you soon. With love and light ✨
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-sm text-[#C4897A] underline underline-offset-4 hover:text-[#2D6B68] transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                /* ── Form ── */
                <>
                  <h3 className="font-serif text-3xl text-[#2D6B68] mb-6">Send a Message</h3>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <Label htmlFor="name" className="text-[#2D6B68]">Full Name *</Label>
                      <Input
                        id="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="mt-2 border-[#C4897A]/30 focus:border-[#2D6B68] focus:ring-[#2D6B68]"
                        placeholder="Your name"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email" className="text-[#2D6B68]">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="mt-2 border-[#C4897A]/30 focus:border-[#2D6B68] focus:ring-[#2D6B68]"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone" className="text-[#2D6B68]">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="mt-2 border-[#C4897A]/30 focus:border-[#2D6B68] focus:ring-[#2D6B68]"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>

                    <div>
                      <Label htmlFor="interest" className="text-[#2D6B68]">I'm interested in *</Label>
                      <select
                        id="interest"
                        required
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="mt-2 w-full px-4 py-2 rounded-lg border border-[#C4897A]/30 focus:border-[#2D6B68] focus:ring-[#2D6B68] focus:outline-none bg-white text-[#1A3A38]"
                      >
                        <option value="">Select a service...</option>
                        <option value="Hypnotherapy">Hypnotherapy</option>
                        <option value="Reiki Healing">Reiki Healing</option>
                        <option value="Spiritual Healing">Spiritual Healing</option>
                        <option value="Guided Meditation & Breath Work">Guided Meditation &amp; Breath Work</option>
                        <option value="Facereading and Current Energy Reading">Facereading and Current Energy Reading</option>
                        <option value="KUNDALINI Awakening">KUNDALINI Awakening</option>
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-[#2D6B68]">Your Message</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="mt-2 border-[#C4897A]/30 focus:border-[#2D6B68] focus:ring-[#2D6B68] min-h-[110px]"
                        placeholder="Share what brought you here and what you hope to heal..."
                      />
                    </div>

                    {error && (
                      <p className="text-red-500 text-sm text-center">{error}</p>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] hover:shadow-xl hover:shadow-[#2D6B68]/30 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Sending...</>
                      ) : (
                        <><Send className="w-4 h-4 mr-2" /> Send Message</>
                      )}
                    </Button>

                    <p className="text-xs text-[#1A3A38]/60 text-center">
                      Your information is kept confidential and sacred.
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>

          {/* Right side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Contact Cards */}
            <div className="flex flex-col gap-3">
              {contactInfo.map((info, index) => {
                const styles = [
                  { bg: 'from-[#1A3A38] to-[#2D6B68]', iconBg: 'bg-white/15', accent: '#7DB5B2' },
                  { bg: 'from-[#2D6B68] to-[#7DB5B2]', iconBg: 'bg-white/15', accent: '#EAC0B4' },
                  { bg: 'from-[#C4897A] to-[#D4A090]',  iconBg: 'bg-white/15', accent: '#F5EDE8' },
                ];
                const s = styles[index % styles.length];
                return (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                    className={`relative overflow-hidden rounded-2xl px-6 py-5 bg-gradient-to-r ${s.bg} shadow-lg flex items-center gap-5 cursor-default`}
                  >
                    <div className="absolute inset-0 opacity-10 pointer-events-none"
                      style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                    <div className={`w-12 h-12 rounded-xl ${s.iconBg} border border-white/20 flex items-center justify-center flex-shrink-0`}>
                      <info.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold tracking-[0.2em] uppercase mb-1" style={{ color: s.accent }}>
                        {info.title}
                      </p>
                      {info.link ? (
                        <a href={info.link} className="text-white font-semibold text-sm hover:text-white/80 transition-colors break-all">
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white font-semibold text-base">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Quick Consultation Pricing */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-[#1A3A38] via-[#2D6B68] to-[#1A3A38] text-white shadow-xl shadow-[#2D6B68]/30"
            >
              <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle, #7DB5B2 1px, transparent 1px)', backgroundSize: '22px 22px' }} />
              <div className="relative flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#7DB5B2]" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#7DB5B2] mb-1">Quick Consultation</p>
                    <p className="font-serif text-lg text-white">Not sure where to start?</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-3xl">$45</div>
                  <div className="text-white/60 text-xs uppercase tracking-wide">30-minute call</div>
                </div>
              </div>
            </motion.div>

            {/* Note */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-[#C4897A]/20"
            >
              <p className="text-[#1A3A38]/70 text-sm leading-relaxed">
                <span className="text-[#2D6B68] font-serif text-lg">A note from Dr. Faryal:</span>
                <br /><br />
                "I honor that reaching out for support is a courageous first step. Every inquiry is met with
                compassion and confidentiality. I look forward to connecting with you and exploring how we can
                work together on your healing journey. With love and light ✨"
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
