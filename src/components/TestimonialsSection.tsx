import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import ScrollRevealHeading from './ScrollRevealHeading';

interface Testimonial {
  id: number;
  content: string;
  name: string;
  role: string;
  company: string;
}

export default function TestimonialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      content: "Data Apps transformed our outdated dashboard into a stunning, responsive platform. Their engineering depth and design execution are outstanding. Highly recommended!",
      name: "Marcus Aurelius",
      role: "VP of Product",
      company: "Acme Corp"
    },
    {
      id: 2,
      content: "Their responsiveness, attention to styling detail, and adherence to clean architectural patterns allowed us to launch our SaaS mobile application ahead of schedule.",
      name: "Sarah Jenkins",
      role: "CTO",
      company: "Kinetic Labs"
    },
    {
      id: 3,
      content: "A masterclass in agency service. They didn't just build what we asked — they planed the roadmap, refined the UX design, and created an enterprise-grade platform.",
      name: "Daniel Cho",
      role: "Co-Founder & CEO",
      company: "Sphere Ink"
    }
  ];

  // Auto sliding
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-[#F9FAFB] text-gray-900 py-24 border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: 3D Review Card Illustration */}
          <div className="lg:col-span-5 flex justify-center perspective-[1000px]">
            <div className="relative w-full max-w-[340px] aspect-[4/5] bg-gradient-to-br from-brand-dark to-[#0F172A] rounded-[24px] p-6 shadow-2xl border border-white/10 flex flex-col justify-between transform rotate-y-[-10deg] rotate-x-[8deg] hover:rotate-y-[0deg] hover:rotate-x-[0deg] transition-all duration-700 select-none group glow-red-strong">
              
              {/* Radial glow overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(32,145,236,0.15),transparent_60%)] rounded-[24px] pointer-events-none" />
              
              {/* Header */}
              <div className="relative flex justify-between items-center z-10">
                <div className="w-10 h-10 rounded-xl bg-brand-red/10 border border-brand-red/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-brand-red" />
                </div>
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-brand-red text-brand-red" />
                  ))}
                </div>
              </div>

              {/* Central Text Quote */}
              <div className="relative z-10 text-center my-6">
                <p className="text-gray-300 font-mono text-xs leading-relaxed italic">
                  "Engineered to scale, designed to inspire."
                </p>
              </div>

              {/* Glass Details Card Overlapping */}
              <div className="relative z-10 bg-white/5 border border-white/10 backdrop-blur-md p-4 rounded-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-red flex items-center justify-center font-bold text-white shadow-md">
                  DA
                </div>
                <div>
                  <h4 className="text-xs font-heading font-bold text-white tracking-wide">
                    CLIENT RETENTION
                  </h4>
                  <p className="text-[10px] text-emerald-400 font-semibold uppercase">
                    98.6% SATISFACTION
                  </p>
                </div>
              </div>

              {/* Decorative side accent lines */}
              <div className="absolute top-20 -left-4 w-8 h-1 bg-brand-red/40 rounded-full blur-[1px]" />
              <div className="absolute bottom-20 -right-4 w-12 h-1 bg-brand-red/40 rounded-full blur-[1px]" />
            </div>
          </div>

          {/* Right Column: Dynamic Slider content */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="text-sm font-bold uppercase tracking-wider text-brand-red mb-3 block">
              Reviews
            </span>
            <ScrollRevealHeading
              text="Hear From Our Clients"
              className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-dark mb-6 flex flex-wrap"
            />

            {/* Rating */}
            <div className="flex items-center gap-1.5 mb-8">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-red text-brand-red" />
                ))}
              </div>
              <span className="text-sm font-bold text-brand-dark font-heading">
                5 Stars Rating
              </span>
            </div>

            {/* Review Content Slider */}
            <div className="min-h-[160px] relative mb-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIdx}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-light mb-6 italic">
                    "{testimonials[activeIdx].content}"
                  </p>
                  <div>
                    <h4 className="font-heading font-extrabold text-brand-dark text-lg">
                      {testimonials[activeIdx].name}
                    </h4>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mt-0.5">
                      {testimonials[activeIdx].role} &middot; {testimonials[activeIdx].company}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slider Navigation */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-gray-200 hover:border-brand-red text-gray-600 hover:text-brand-red flex items-center justify-center cursor-pointer transition-all duration-200"
                  aria-label="Previous review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full border border-gray-200 hover:border-brand-red text-gray-600 hover:text-brand-red flex items-center justify-center cursor-pointer transition-all duration-200"
                  aria-label="Next review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIdx(index)}
                    className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${
                      activeIdx === index ? 'w-6 bg-brand-red' : 'bg-gray-300'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
