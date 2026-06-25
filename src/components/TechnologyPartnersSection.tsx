import { Zap } from 'lucide-react';
import ScrollRevealHeading from './ScrollRevealHeading';

export default function TechnologyPartnersSection() {
  const techs = [
    { name: 'React', description: 'Interactive Client Interfaces', color: 'hover:border-cyan-500/30 hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:text-cyan-500' },
    { name: 'Next.js', description: 'Static Generation & SSR', color: 'hover:border-white/20 hover:shadow-[0_0_30px_rgba(255,255,255,0.05)] hover:text-gray-300' },
    { name: 'Node.js', description: 'Event-driven Backend APIs', color: 'hover:border-green-500/30 hover:shadow-[0_0_30px_rgba(34,197,94,0.15)] hover:text-green-500' },
    { name: 'PHP', description: 'Stable Legacy Backend Services', color: 'hover:border-indigo-500/30 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] hover:text-indigo-500' },
    { name: 'Laravel', description: 'Robust Architecture & Security', color: 'hover:border-red-500/30 hover:shadow-[0_0_30px_rgba(239,68,68,0.15)] hover:text-red-500' },
    { name: 'MySQL', description: 'Scalable Relational Storage', color: 'hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:text-blue-500' },
    { name: 'AWS', description: 'Secure Hosting & Serverless', color: 'hover:border-amber-500/30 hover:shadow-[0_0_30px_rgba(245,158,11,0.15)] hover:text-amber-500' },
    { name: 'Flutter', description: 'Cross-platform Native Mobile', color: 'hover:border-sky-500/30 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] hover:text-sky-500' }
  ];

  return (
    <section className="bg-white text-gray-900 py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-red mb-3 block">
            Our Stack
          </span>
          <ScrollRevealHeading
            text="Technology Partners"
            className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-dark mb-4 flex flex-wrap justify-center"
          />
          <p className="text-gray-500 font-light text-sm">
            We build exclusively with industry-validated technologies to ensure security, performance, and long-term maintainability.
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {techs.map((tech) => (
            <div
              key={tech.name}
              className={`p-6 bg-gray-50 border border-gray-100 rounded-[20px] transition-all duration-300 group flex flex-col justify-between ${tech.color}`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-heading font-extrabold text-xl text-brand-dark tracking-tight">
                  {tech.name}
                </span>
                <Zap className="w-4 h-4 text-gray-300 group-hover:text-inherit transition-colors duration-300" />
              </div>
              <p className="text-xs text-gray-500 leading-normal font-medium">
                {tech.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
