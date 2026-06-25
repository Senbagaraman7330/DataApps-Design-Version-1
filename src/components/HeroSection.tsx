import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import heroBg from '../asset/Design.png';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Hook into scroll progress of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax offsets for background text
  const visualX = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const cultureX = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen bg-[#f8f9fa] flex flex-col justify-center items-center overflow-hidden text-black pt-24 pb-16"
    >
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to right, #000000 1px, transparent 1px), linear-gradient(to bottom, #000000 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating Logo Color Glows (Softened for Light Background) */}
      <motion.div
        animate={{
          x: [0, 20, -15, 0],
          y: [0, -20, 15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 15,
          ease: "easeInOut"
        }}
        className="absolute top-[25%] left-[25%] w-[300px] h-[300px] rounded-full bg-[#2091ec]/10 blur-[100px] pointer-events-none"
      />
      <motion.div
        animate={{
          x: [0, -15, 20, 0],
          y: [0, 20, -15, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 18,
          ease: "easeInOut"
        }}
        className="absolute bottom-[25%] right-[25%] w-[320px] h-[320px] rounded-full bg-[#eb5b8f]/10 blur-[110px] pointer-events-none"
      />

      {/* Massive Background Text in Front with Mix-Blend-Difference (Diagonal Position) */}
      <motion.h1
        initial={{ x: "-15%", opacity: 0 }}
        animate={{ x: "0%", opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="absolute top-[26%] left-[4vw] md:left-[6vw] text-[16vw] md:text-[13vw] leading-[0.75] uppercase font-semibold tracking-tighter mix-blend-difference text-white pointer-events-none z-30"
        style={{ x: visualX }}
      >
        FUTURE
      </motion.h1>
      
      <motion.h1
        initial={{ x: "15%", opacity: 0 }}
        animate={{ x: "0%", opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="absolute bottom-[32%] right-[4vw] md:right-[6vw] text-[16vw] md:text-[13vw] leading-[0.75] uppercase font-semibold tracking-tighter mix-blend-difference text-white pointer-events-none z-30"
        style={{ x: cultureX }}
      >
        READY
      </motion.h1>

      {/* Center Collage Block */}
      <motion.div
        initial={{ scale: 0.8, rotate: 0, opacity: 0 }}
        animate={{ scale: 1, rotate: -2, opacity: 1 }}
        transition={{ duration: 1.5, ease: [0.25, 1, 0.5, 1] }}
        className="relative z-10 mx-auto w-[80%] md:w-[34%] aspect-[4/5] md:aspect-square bg-black p-2 md:p-4 rotate-[-2deg] shadow-[0_15px_35px_rgba(0,0,0,0.12)]"
      >
        <img
          src={heroBg}
          alt="Abstract Structure"
          className="w-full h-full object-cover grayscale contrast-125 opacity-85"
        />
      </motion.div>

      {/* Bottom Content Paragraph */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-40 text-center max-w-2xl px-6 mt-12 text-gray-500 text-xs md:text-sm font-normal tracking-wide leading-relaxed"
      >
        We specialize in custom software development, enterprise solutions, and AI-driven technologies to streamline operations, enhance productivity, and drive business innovation.
      </motion.p>
    </section>
  );
}
