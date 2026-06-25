import { ArrowUpRight } from 'lucide-react';
import logoImg from '../asset/logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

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

  const companyLinks = [
    { label: 'About Us', target: 'about' },
    { label: 'Services', target: 'services' },
    { label: 'Our Solutions', target: 'solutions' },
    { label: 'Contact Us', target: 'contact' }
  ];

  return (
    <footer className="bg-[#0b0f1a] text-white border-t border-white/5 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6 cursor-pointer group w-fit" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <img 
                src={logoImg} 
                alt="Data Apps Logo" 
                className="h-10 w-auto object-contain" 
              />
            </div>
            <p className="text-gray-400 mb-8 max-w-sm text-sm leading-relaxed">
              GJ Global delivers innovative IT solutions and expert support to drive business transformation and digital success worldwide.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              {/* LinkedIn */}
              <a 
                href="https://www.linkedin.com/company/gj-global/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-brand-blue flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 border border-white/5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              {/* YouTube */}
              <a 
                href="https://www.youtube.com/@gjglobal8256" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-red-600 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 border border-white/5"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.163c-.272-1.016-1.074-1.819-2.091-2.092C19.558 3.5 12 3.5 12 3.5s-7.558 0-9.407.571c-1.017.273-1.819 1.076-2.092 2.092C0 8.01 0 12 0 12s0 3.99.501 5.837c.273 1.016 1.075 1.819 2.092 2.092C4.442 20.5 12 20.5 12 20.5s7.558 0 9.407-.571c1.017-.273 1.819-1.076 2.092-2.092C24 15.99 24 12 24 12s0-3.99-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Links Column - Company */}
          <div>
            <h4 className="font-heading text-sm font-semibold tracking-wider text-white uppercase mb-6">
              Company
            </h4>
            <ul className="space-y-4">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.target)}
                    className="text-sm text-gray-400 hover:text-brand-blue hover:translate-x-1 transition-all duration-200 cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Quick Reference */}
          <div>
            <h4 className="font-heading text-sm font-semibold tracking-wider text-white uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-brand-blue transition-all duration-200">
                  Web App Development
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-brand-blue transition-all duration-200">
                  Mobile App Development
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-brand-blue transition-all duration-200">
                  UX/UI Design
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-gray-400 hover:text-brand-blue transition-all duration-200">
                  DevOps
                </a>
              </li>
            </ul>
          </div>

          {/* Contact details */}
          <div>
            <h4 className="font-heading text-sm font-semibold tracking-wider text-white uppercase mb-6">
              Support
            </h4>
            <p className="text-sm text-gray-400 mb-2 font-mono">
              info@dataapps.com
            </p>
            <p className="text-sm text-gray-400 mb-4 font-mono">
              +91 9895553353
            </p>
            <button
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue uppercase tracking-wider hover:underline"
            >
              Get Support
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {currentYear} GJ Global. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="https://www.gjglobalsoft.com/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="https://www.gjglobalsoft.com/terms-and-conditions" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
