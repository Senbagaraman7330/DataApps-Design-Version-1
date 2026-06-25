import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Layers, Smartphone, RefreshCw } from 'lucide-react';
import ScrollRevealHeading from './ScrollRevealHeading';

export default function ServicesShowcaseSection() {
  const [activeCard, setActiveCard] = useState<number>(0);

  const services = [
    {
      id: 0,
      title: 'Web App Development',
      subtitle: 'Enterprise-grade Applications',
      description: 'We architect, develop, and scale high-performance web applications using modern stacks like React, Node, and AWS. Built with clean types, reliable tests, and optimized SEO structures.',
      icon: Code,
      glowColor: 'rgba(32,145,236,0.3)',
      metric: '99.9% Uptime'
    },
    {
      id: 1,
      title: 'UI/UX Design',
      subtitle: 'Modern Premium Interface',
      description: 'Stunning user-centered design systems with Outfit & Syne typography, glassmorphism card components, and subtle motion micro-animations that deliver high-conversion user experiences.',
      icon: Layers,
      glowColor: 'rgba(107,195,191,0.3)',
      metric: 'Aesthetic Focus'
    },
    {
      id: 2,
      title: 'Mobile Development',
      subtitle: 'Native & Cross-platform',
      description: 'High-performance native iOS & Android applications built using Flutter or React Native, tailored for seamless native interactions, responsive speeds, and offline support.',
      icon: Smartphone,
      glowColor: 'rgba(235,91,143,0.3)',
      metric: 'Fast Deployment'
    },
    {
      id: 3,
      title: 'Digital Transformation',
      subtitle: 'Cloud & Infrastructure',
      description: 'Modernizing legacy architectures through cloud migrations, database integrations, and automated pipelines, paving the way for scalable future-ready digital workflows.',
      icon: RefreshCw,
      glowColor: 'rgba(22,43,114,0.3)',
      metric: 'Enterprise Ready'
    }
  ];

  return (
    <section id="services" className="bg-[#050505] text-white py-24 border-b border-white/5 relative overflow-hidden">
      {/* Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-red/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-red mb-3 block">
            What We Do
          </span>
          <ScrollRevealHeading
            text="We Help You Plan and Execute Ideas"
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-6 flex flex-wrap justify-center"
          />
          <p className="text-gray-400 font-light">
            Empowering your organization with reliable software development, intuitive design thinking, and robust system integration.
          </p>
        </div>

        {/* Expandable Cards Layout (Desktop: Horizontal; Mobile: Vertical Accordion) */}
        <div className="hidden lg:flex gap-6 h-[480px]">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = activeCard === index;

            return (
              <motion.div
                key={service.id}
                onMouseEnter={() => setActiveCard(index)}
                className={`relative rounded-[24px] p-8 overflow-hidden cursor-pointer flex flex-col justify-between transition-all duration-500 border ${isActive
                    ? 'border-brand-red/30 bg-white/[0.04]'
                    : 'border-white/5 bg-white/[0.01]'
                  }`}
                style={{
                  width: isActive ? '45%' : '18.33%',
                  boxShadow: isActive ? `0 0 50px ${service.glowColor}` : 'none'
                }}
              >
                {/* Diagonal Glow Effect */}
                <div
                  className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  style={{ backgroundColor: service.glowColor }}
                />

                {/* Top: Icon & Metric */}
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 ${isActive ? 'bg-brand-red text-white' : 'bg-white/5 text-gray-300'
                    }`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  {isActive && (
                    <span className="text-[10px] font-mono tracking-widest text-brand-red uppercase font-semibold bg-brand-red/10 px-2.5 py-1 rounded-full border border-brand-red/20">
                      {service.metric}
                    </span>
                  )}
                </div>

                {/* Bottom Contents */}
                <div>
                  <h3 className={`font-heading font-extrabold text-2xl mb-1 tracking-tight transition-colors duration-300 ${isActive ? 'text-white' : 'text-gray-400'
                    }`}>
                    {service.title}
                  </h3>
                  <p className="text-xs text-brand-red font-semibold uppercase tracking-wider mb-4">
                    {service.subtitle}
                  </p>

                  {isActive ? (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 }}
                      className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md"
                    >
                      {service.description}
                    </motion.p>
                  ) : (
                    <div className="h-0 overflow-hidden" />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile Accordion Layout */}
        <div className="lg:hidden space-y-4">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isActive = activeCard === index;

            return (
              <div
                key={service.id}
                onClick={() => setActiveCard(isActive ? -1 : index)}
                className={`rounded-[20px] p-6 border transition-all duration-300 ${isActive
                    ? 'border-brand-red/30 bg-white/[0.04] shadow-lg'
                    : 'border-white/5 bg-white/[0.01]'
                  }`}
                style={{
                  boxShadow: isActive ? `0 0 30px ${service.glowColor}` : 'none'
                }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isActive ? 'bg-brand-red text-white' : 'bg-white/5 text-gray-300'
                      }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-lg text-white">
                        {service.title}
                      </h3>
                      <p className="text-[10px] text-brand-red font-semibold uppercase tracking-wider">
                        {service.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">
                    {isActive ? 'CLOSE' : 'OPEN'}
                  </span>
                </div>

                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="mt-6 pt-4 border-t border-white/5"
                  >
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-brand-red bg-brand-red/10 px-2 py-0.5 rounded border border-brand-red/20 uppercase font-semibold">
                        {service.metric}
                      </span>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}