import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function PortfolioGallerySection() {
  const sliderRef = useRef<HTMLDivElement>(null);

  const solutions = [
    {
      id: 1,
      title: 'GJ Concierge',
      subtitle: 'GJ Concierge is your all-in-one digital concierge platform designed to streamline guest services, appointment scheduling, and facility management.',
      bgImage: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/banner_693d2ae30bfbf7.25835333.jpg',
      icon: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/parallax6901f84b9f3089.02935182.svg',
      link: 'https://www.gjglobalsoft.com/solutions/gj-concierge'
    },
    {
      id: 2,
      title: 'GJ Edu',
      subtitle: 'Transforming Education: How the Education Management System (EMS) is Changing the Game.',
      bgImage: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/banner_693d2af6054d96.89612374.jpg',
      icon: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/parallax6901f85c212367.02435452.svg',
      link: 'https://www.gjglobalsoft.com/solutions/gj-edu'
    },
    {
      id: 3,
      title: 'GJ Health',
      subtitle: 'GJ HEALTH is a powerful digital health management solution by GJ Global, designed to simplify and streamline operations across clinics, hospitals, and healthcare providers.',
      bgImage: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/banner_693d2b042ca086.07103320.jpg',
      icon: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/parallax6901f86ad69277.30446668.svg',
      link: 'https://www.gjglobalsoft.com/solutions/gj-health'
    },
    {
      id: 4,
      title: 'AutoCare 360',
      subtitle: 'AUTOCARE 360 by GJ Global is a smart digital platform built to streamline and modernize the operations of automotive service centers, garages, and vehicle care businesses.',
      bgImage: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/banner_693d2b14b65ed1.17452795.jpg',
      icon: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/parallax6901f879121a06.69762982.svg',
      link: 'https://www.gjglobalsoft.com/solutions/autocare360'
    },
    {
      id: 5,
      title: 'ParkEZY',
      subtitle: 'ParkEazy by GJ Global is a smart parking management solution designed to streamline vehicle entry, exit, and fee collection.',
      bgImage: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/banner_693d2b23ba74b3.02575913.jpg',
      icon: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/parallax6901f8b0d6c288.53471635.svg',
      link: 'https://www.gjglobalsoft.com/solutions/parkezy'
    },
    {
      id: 6,
      title: 'Attendix',
      subtitle: 'Smart attendance management solution that ensures accurate tracking, seamless scheduling, and real-time insights.',
      bgImage: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/banner_6955012567fec7.50538993.jpg',
      icon: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/parallax6958e10d9170a0.71576429.svg',
      link: 'https://www.gjglobalsoft.com/solutions/attendix'
    },
    {
      id: 7,
      title: 'AssetPro',
      subtitle: 'AssetPro is a next-generation Asset Management System designed to help organizations track, manage, and optimize their physical and digital assets throughout their entire lifecycle.',
      bgImage: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/banner_6964cda2758802.29447348.jpg',
      icon: 'https://www.gjglobalsoft.com//imgserver/uploads/attachments/parallax696493110d5500.89561925.svg',
      link: 'https://www.gjglobalsoft.com/solutions/assetpro'
    }
  ];

  const handleScroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollAmount = clientWidth * 0.7;
      const targetScroll = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      sliderRef.current.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="solutions" className="bg-white text-brand-dark py-24 border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs md:text-sm font-bold tracking-widest text-brand-blue uppercase mb-3 block">
              Our Solutions
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-brand-dark">
              Curated for Your Growth
            </h2>
          </div>
          
          {/* Slider navigation */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleScroll('left')}
              className="w-12 h-12 rounded-full border border-gray-200 hover:border-brand-blue text-gray-600 hover:text-brand-blue flex items-center justify-center cursor-pointer transition-all duration-300 active:scale-95"
              aria-label="Scroll left"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => handleScroll('right')}
              className="w-12 h-12 rounded-full border border-gray-200 hover:border-brand-blue text-gray-600 hover:text-brand-blue flex items-center justify-center cursor-pointer transition-all duration-300 active:scale-95"
              aria-label="Scroll right"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Slider Area */}
        <div 
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory no-scrollbar"
          style={{ scrollBehavior: 'smooth' }}
        >
          {solutions.map((sol) => (
            <motion.div
              key={sol.id}
              className="flex-shrink-0 w-[290px] sm:w-[320px] rounded-2xl overflow-hidden shadow-md bg-[#f4f6f8] border border-gray-100 flex flex-col snap-start group cursor-pointer hover:-translate-y-1 transition-transform duration-300"
              onClick={() => window.open(sol.link, '_blank')}
            >
              {/* Solution image */}
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={sol.bgImage} 
                  alt={`${sol.title} background`} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Solution content */}
              <div className="p-6 flex flex-col items-center text-center flex-grow">
                <img 
                  src={sol.icon} 
                  alt={`${sol.title} icon`} 
                  className="w-12 h-12 object-contain mb-4"
                />
                <h3 className="font-extrabold text-lg text-brand-dark mb-2 group-hover:text-brand-blue transition-colors duration-200">
                  {sol.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed line-clamp-3">
                  {sol.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
