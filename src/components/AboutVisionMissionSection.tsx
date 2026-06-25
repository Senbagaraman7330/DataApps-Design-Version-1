import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function AboutVisionMissionSection() {
  const graphicContainerVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  const contentContainerVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6, staggerChildren: 0.1 } }
  };

  return (
    <section id="about" className="bg-white text-brand-dark py-24 overflow-hidden border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Vertical Large Image */}
          <motion.div
            className="lg:col-span-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={graphicContainerVariants}
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <img 
                src="https://www.gjglobalsoft.com/assets/images/home/what-we-do/img1.jpg" 
                alt="GJ Global team work representation" 
                className="w-full h-auto object-cover max-h-[580px] hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          {/* Right Column: Content Grid */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={contentContainerVariants}
          >
            <span className="text-xs md:text-sm font-bold tracking-widest text-brand-blue uppercase mb-3 block">
              WHAT WE DO
            </span>
            
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-6 text-brand-dark leading-tight">
              We Help You Plan and Execute Ideas
            </h2>
            
            <p className="text-gray-600 mb-8 text-base md:text-lg leading-relaxed">
              We offer consultation, design, development, testing and support for your digital projects. We operate with our core values of integrity, dedication, and innovation.
            </p>

            {/* Inner Grid: Small Images stacked vs. Vision/Mission list */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Stacked Images Column */}
              <div className="md:col-span-5 space-y-4">
                <div className="rounded-xl overflow-hidden shadow-md">
                  <img 
                    src="https://www.gjglobalsoft.com/assets/images/home/what-we-do/img2.jpg" 
                    alt="Strategic planning mockup" 
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="rounded-xl overflow-hidden shadow-md relative group">
                  <a 
                    href="https://www.youtube.com/@gjglobal8256" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <img 
                      src="https://www.gjglobalsoft.com/assets/images/home/what-we-do/img3.jpg" 
                      alt="GJ Global YouTube link teaser" 
                      className="w-full h-auto object-cover group-hover:opacity-90 transition-opacity duration-300"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors duration-300">
                      <div className="w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-5 h-5 fill-current ml-0.5" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              {/* Vision and Mission Column */}
              <div className="md:col-span-7 space-y-6">
                
                {/* Vision Card */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
                    <img 
                      src="https://www.gjglobalsoft.com/assets/img/icon/checkmark2.svg" 
                      alt="checkmark icon" 
                      className="w-4 h-4"
                    />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-brand-dark text-lg mb-1">Our Vision</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      To be a highly respected technology services company, renowned for our exceptional technical team and impeccable project deliveries.
                    </p>
                  </div>
                </div>

                {/* Mission Card */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
                    <img 
                      src="https://www.gjglobalsoft.com/assets/img/icon/checkmark2.svg" 
                      alt="checkmark icon" 
                      className="w-4 h-4"
                    />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-brand-dark text-lg mb-1">Our Mission</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      To achieve our goals through effective communication, integrity, and respect towards our team, clients, and partners.
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <a 
                    href="https://www.gjglobalsoft.com/about-us"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-brand-dark hover:bg-brand-dark/90 text-white text-sm font-semibold rounded-full shadow-md transition-colors duration-300"
                  >
                    Discover More
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

              </div>

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
