import { ArrowUpRight, Mail } from 'lucide-react';
import ScrollRevealHeading from './ScrollRevealHeading';

export default function FinalCTASection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="bg-[#F7F7F7] text-gray-900 py-24 text-center border-b border-gray-100 relative overflow-hidden">
      {/* Decorative light circle glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
        <ScrollRevealHeading
          text="Let's Build Something Meaningful Together"
          className="text-3xl md:text-5xl font-extrabold tracking-tight text-brand-dark mb-6 leading-tight max-w-2xl flex flex-wrap justify-center"
        />
        <p className="text-gray-500 font-light leading-relaxed mb-10 max-w-lg">
          Whether you want to build a new enterprise application from scratch, modernise your stack, or design a premium interface, our team is ready.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full sm:w-auto">
          <button
            onClick={() => scrollToSection('contact')}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-brand-red hover:bg-brand-red-hover text-white font-semibold rounded-full shadow-[0_4px_20px_rgba(32,145,236,0.35)] hover:shadow-[0_4px_25px_rgba(32,145,236,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
          >
            Start Your Project
            <ArrowUpRight className="w-5 h-5" />
          </button>
          
          <a
            href="mailto:hello@company.com"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-brand-dark hover:bg-brand-dark/95 text-white font-semibold rounded-full shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300"
          >
            <Mail className="w-4 h-4 text-brand-red" />
            hello@company.com
          </a>
        </div>
      </div>
    </section>
  );
}
