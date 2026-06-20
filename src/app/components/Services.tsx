import { motion } from 'motion/react';
import { Brain, Sparkles, Wind, Flower2, Compass, Zap, ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import hypnotherapyImage from '../../imports/mainpage_pictures/hypnotherapy.jpeg';
import reikiImage from '../../imports/mainpage_pictures/Reiki.jpeg';
import spiritualImage from '../../imports/mainpage_pictures/Spiritual Healing.jpeg';
import faceReadingImage from '../../imports/mainpage_pictures/Facereading.jpeg';
import psychicHealingImage from '../../imports/mainpage_pictures/Psychic healing.jpeg';
import guidedMeditationImage from '../../imports/mainpage_pictures/guided_mediation.jpeg';

export function Services() {
  const services = [
    {
      icon: Brain,
      title: 'Hypnotherapy',
      description: 'Access your subconscious mind to release limiting beliefs, heal past traumas, and reprogram your thoughts for lasting positive change.',
      image: hypnotherapyImage,
      link: '/hypnosis',
      gradient: 'from-[#2D6B68] to-[#7DB5B2]'
    },
    {
      icon: Sparkles,
      title: 'Reiki Healing',
      description: 'Experience the flow of universal life force energy to balance your chakras, clear energetic blockages, and restore natural vitality.',
      image: reikiImage,
      link: '/reiki',
      gradient: 'from-[#C4897A] to-[#EAC0B4]'
    },
    {
      icon: Compass,
      title: 'Spiritual Healing',
      description: 'Reconnect with your soul\'s wisdom through intuitive guidance, energy clearing, and deep spiritual counselling.',
      image: spiritualImage,
      link: '/spiritual',
      gradient: 'from-[#2D6B68] to-[#C4897A]'
    },
    {
      icon: Wind,
      title: 'Guided Meditation & Breath Work',
      description: 'Calm your nervous system, elevate your energy, and unlock deep emotional release through conscious breathing and guided meditation.',
      image: guidedMeditationImage,
      link: '/contact',
      gradient: 'from-[#7DB5B2] to-[#2D6B68]'
    },
    {
      icon: Flower2,
      title: 'Facereading and Current Energy Reading',
      description: 'Discover the hidden patterns, energetic blueprint, and life story written in your unique facial features.',
      image: faceReadingImage,
      link: '/facereading',
      gradient: 'from-[#EAC0B4] to-[#C4897A]'
    },
    {
      icon: Zap,
      title: 'KUNDALINI Awakening',
      description: 'Receive intuitive psychic insight combined with powerful energy healing to clear blocks, restore flow, and elevate your vibration.',
      image: psychicHealingImage,
      link: '/contact',
      gradient: 'from-[#7DB5B2] to-[#EAC0B4]'
    }
  ];

  return (
    <section id="services" className="relative pt-10 pb-24 overflow-hidden bg-gradient-to-b from-white via-[#F5EDE8] to-white">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-40 left-20 w-64 h-64 rounded-full bg-gradient-to-br from-[#7DB5B2]/30 to-transparent blur-3xl" />
        <div className="absolute bottom-40 right-20 w-80 h-80 rounded-full bg-gradient-to-br from-[#C4897A]/30 to-transparent blur-3xl" />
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
            <span className="text-sm text-[#2D6B68]">Healing Modalities</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A3A38] mb-4">
            Transformational
            <span className="block bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] bg-clip-text text-transparent pb-2">
              Healing Services
            </span>
          </h2>
          <p className="text-lg text-[#1A3A38]/70 max-w-2xl mx-auto">
            Each service is thoughtfully designed to guide you toward wholeness, balance, and profound inner peace
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              className="group"
            >
              <RouterLink
                to={service.link}
                className="relative flex flex-col h-full bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-[#2D6B68]/10 transition-all duration-500 border border-[#C4897A]/10"
              >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Gradient Overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-40 group-hover:opacity-50 transition-opacity`} />

                  {/* Icon */}
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <service.icon className="w-6 h-6 text-[#2D6B68]" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-3 flex-1 flex flex-col">
                  <h3 className="font-serif text-2xl text-[#2D6B68] group-hover:text-[#7DB5B2] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#1A3A38]/70 leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#2D6B68] pt-1">
                    Learn More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>

                {/* Decorative Bottom Border */}
                <div className={`h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
              </RouterLink>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16"
        >
          <div className="inline-block bg-gradient-to-r from-[#EAC0B4]/50 to-[#7DB5B2]/20 rounded-2xl p-8 border border-[#C4897A]/20">
            <p className="text-lg text-[#1A3A38]/80 mb-2">
              Not sure which service is right for you?
            </p>
            <p className="text-[#2D6B68] font-serif text-xl mb-6">
              Book a 20-30 minute consultation call and let's find the healing path that's right for you
            </p>
            <Button
              asChild
              size="lg"
              className="btn-shimmer bg-gradient-to-r from-[#2D6B68] to-[#C4897A] text-white hover:shadow-xl hover:shadow-[#2D6B68]/25 hover:scale-105 transition-all duration-300 px-8"
            >
              <RouterLink to="/contact">
                <Sparkles className="w-4 h-4 mr-2" />
                Book Consultation Call
              </RouterLink>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
