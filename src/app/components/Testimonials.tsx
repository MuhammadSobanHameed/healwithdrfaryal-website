import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Star, Quote, Sparkles, Volume2 } from 'lucide-react';
import { CountUp } from './CountUp';
import audioTestimonial from '../../imports/audio_testimonial.mp4';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from './ui/carousel';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Joseph',
      role: '2 Months Healing Plan',
      image: '🙏',
      rating: 5,
      text: "Hi. Assalamualaikum Dr Faryal. My experience was really good. I had a really bad situation of health and felt really lazy. I had no routine and was feeling stressed out. After taking your healing plan, my moods have improved, my work life balance has become better. I am unconsciously staying happy. My mind has healed. Whenever I sleep, my body feels lighter when I wake up. Also, I have less anxiety in days. Thank you so much for guiding me and helping me with all my issues. Energy healing has done miracles for me.",
      highlight: 'Improved mood, energy & less anxiety'
    },
    {
      name: 'Alaa Almeen',
      role: 'Detail Consultation & Chain Analysis Client',
      image: '🌸',
      rating: 5,
      text: "I was very depressed to find someone who would understand how I felt, like really, and have a powerful intention to help me.. like really. When I saw Dr. Faryal's proposal, I felt so much honesty and this will to help me. She was and still for me as an older sister who cares about her patients and sees them more like a part of her life than just clients. She is a good listener, makes time for the sessions always even if it was very late for her and a good adviser as well. I have no doubt to recommend her 100%. Thank you for everything.",
      highlight: 'Recommends Dr. Faryal 100%'
    },
    {
      name: 'Armita Kaur',
      role: 'Hypnotherapy Client',
      image: '🌟',
      rating: 5,
      text: "She's amazing, goes above and beyond! I will rehire for sure when needed, and recommend her to anyone!",
      highlight: 'Goes above and beyond'
    },
    {
      name: 'Tara Samuel',
      role: 'Hypnotherapy: Mindset Shift & Confidence Building',
      image: '🦋',
      rating: 5,
      text: "Dr. Faryal excels in her work, displaying exceptional attention to detail and a high level of professionalism. Throughout our sessions, she demonstrated a deep understanding of mindset shifts, mental deprogramming, and confidence building. Her approach was personalized and effective, which helped me to overcome various challenges. I can't thank her enough for the support she provided and the remarkable impact she had on my personal development. I recommend her to anyone seeking a professional and transformative hypnotherapy experience. She is truly an exceptional hypnotherapist, and I look forward to working with her again in the near future.",
      highlight: 'Detail-oriented & truly professional'
    },
    {
      name: 'Sarah Mitchell',
      role: 'Hypnotherapy: Mindset Shift Client',
      image: '✨',
      rating: 5,
      text: "I've been seeing Dr. Faryal as my therapist and it has been a life changing experience. We've done both talking and hypnosis sessions.",
      highlight: 'Clear communicator'
    },
    {
      name: 'Daniel Reyes',
      role: 'Psychological Therapy Client',
      image: '🌙',
      rating: 5,
      text: "Great experience and very attentive, brilliant and kind hearted therapist!",
      highlight: 'Professional'
    },
    {
      name: 'Priya Anand',
      role: 'Consultation & Advising Client',
      image: '💫',
      rating: 5,
      text: "She was incredibly helpful and provided excellent assistance. I appreciate her support!!",
      highlight: 'Solution oriented'
    },
    {
      name: 'Michael Chen',
      role: 'Meditation Client',
      image: '🕊️',
      rating: 5,
      text: "Dr Faryal's credentials speak for themselves, she is definitely one of the most talented people based on her credentials, which include a plethora of various different professional certifications.",
      highlight: 'Committed to quality'
    }
  ];

  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on('select', () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const interval = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext();
      } else {
        api.scrollTo(0);
      }
    }, 6000);
    return () => clearInterval(interval);
  }, [api]);

  return (
    <section id="testimonials" className="relative pt-10 pb-24 overflow-hidden bg-gradient-to-b from-white via-[#F5EDE8] to-white">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-96 h-96 rounded-full bg-gradient-to-br from-[#7DB5B2]/30 to-transparent blur-3xl" />
        <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-gradient-to-br from-[#EAC0B4]/30 to-transparent blur-3xl" />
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
            <span className="text-sm text-[#2D6B68]">Client Stories</span>
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#1A3A38] mb-4">
            Voices of
            <span className="block bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2] bg-clip-text text-transparent pb-2">
              Real Transformation
            </span>
          </h2>
          <p className="text-lg text-[#1A3A38]/70 max-w-2xl mx-auto">
            Real stories from souls who have experienced profound transformation through healing
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-5xl mx-auto"
        >
          <Carousel setApi={setApi} opts={{ loop: true, align: 'center' }} className="px-2">
            <CarouselContent className="items-center">
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={testimonial.name}
                  className="basis-[85%] sm:basis-[60%] md:basis-[46%] lg:basis-[38%]"
                >
                  <div
                    className={`transition-all duration-500 ease-out ${
                      index === current
                        ? 'scale-100 opacity-100 blur-none'
                        : 'scale-[0.88] opacity-50 blur-[1.5px]'
                    }`}
                  >
                    <div className="relative h-full min-h-[480px] sm:min-h-[520px] flex flex-col bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-[#C4897A]/10">
                      {/* Quote Icon */}
                      <div className="absolute top-6 right-6 opacity-10">
                        <Quote className="w-16 h-16 text-[#2D6B68]" />
                      </div>

                      {/* Stars */}
                      <div className="flex gap-1 mb-4">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#C4897A] text-[#C4897A]" />
                        ))}
                      </div>

                      {/* Highlight Badge */}
                      <div className="inline-block self-start px-3 py-1 rounded-full bg-gradient-to-r from-[#EAC0B4]/50 to-[#7DB5B2]/20 border border-[#C4897A]/20 mb-4">
                        <span className="text-xs text-[#2D6B68]">{testimonial.highlight}</span>
                      </div>

                      {/* Testimonial Text */}
                      <p className="text-[#1A3A38]/80 leading-relaxed mb-6 relative z-10 text-base flex-1">
                        "{testimonial.text}"
                      </p>

                      {/* Author */}
                      <div className="flex items-center gap-3 pt-4 border-t border-[#C4897A]/20">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#2D6B68] to-[#7DB5B2] flex items-center justify-center text-2xl">
                          {testimonial.image}
                        </div>
                        <div>
                          <div className="text-[#2D6B68]">{testimonial.name}</div>
                          <div className="text-sm text-[#1A3A38]/60">{testimonial.role}</div>
                        </div>
                      </div>

                      {/* Decorative Corner */}
                      <div className="absolute bottom-0 left-0 w-20 h-20 bg-gradient-to-tr from-[#7DB5B2]/5 to-transparent rounded-tr-full" />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex border-[#C4897A]/30 text-[#2D6B68] hover:bg-[#2D6B68] hover:text-white -left-2 sm:-left-4 lg:-left-12" />
            <CarouselNext className="hidden sm:flex border-[#C4897A]/30 text-[#2D6B68] hover:bg-[#2D6B68] hover:text-white -right-2 sm:-right-4 lg:-right-12" />
          </Carousel>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.name}
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to testimonial ${index + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  current === index
                    ? 'w-8 bg-gradient-to-r from-[#2D6B68] to-[#7DB5B2]'
                    : 'w-2.5 bg-[#C4897A]/30 hover:bg-[#C4897A]/50'
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Audio Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto mt-16"
        >
          <div className="relative bg-gradient-to-br from-[#1A3A38] via-[#2D6B68] to-[#1A3A38] rounded-3xl p-8 shadow-2xl shadow-[#2D6B68]/30 overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none"
              style={{ backgroundImage: 'radial-gradient(circle, #7DB5B2 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            <div className="relative flex flex-col sm:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
                <Volume2 className="w-7 h-7 text-[#7DB5B2]" />
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#7DB5B2] mb-1">In Her Own Voice</p>
                <p className="font-serif text-xl text-white mb-3">Maya R. — 2 Months Healing Plan Client</p>
                <audio controls className="w-full" src={audioTestimonial} />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-white rounded-2xl p-8 shadow-xl border border-[#C4897A]/20">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
              <div>
                <div className="text-4xl font-serif text-[#2D6B68] mb-1"><CountUp end={4.9} decimals={1} />/5</div>
                <div className="text-sm text-[#1A3A38]/60">Average Rating</div>
                <div className="flex gap-0.5 mt-2 justify-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#C4897A] text-[#C4897A]" />
                  ))}
                </div>
              </div>
              <div className="hidden sm:block h-16 w-px bg-[#C4897A]/30" />
              <div>
                <div className="text-4xl font-serif text-[#2D6B68] mb-1"><CountUp end={500} suffix="+" /></div>
                <div className="text-sm text-[#1A3A38]/60">Clients Served</div>
              </div>
              <div className="hidden sm:block h-16 w-px bg-[#C4897A]/30" />
              <div>
                <div className="text-4xl font-serif text-[#2D6B68] mb-1"><CountUp end={98} suffix="%" /></div>
                <div className="text-sm text-[#1A3A38]/60">Would Recommend</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
