import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

interface ScrollRevealHeadingProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'div';
  variants?: any;
}

export default function ScrollRevealHeading({ text, className, as = 'h2', variants }: ScrollRevealHeadingProps) {
  const headingRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ["start 85%", "start 50%"]
  });

  const words = text.split(" ");
  
  // Use Framer Motion's dynamic component creation
  const MotionComponent = motion(as);

  return (
    <MotionComponent
      ref={headingRef as any}
      className={className}
      variants={variants}
    >
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        
        // Translate scroll progress into opacity transition
        const opacity = useTransform(scrollYProgress, [start, end], [0.15, 1]);

        if (shouldReduceMotion) {
          return <span key={i} className="mr-2">{word}</span>;
        }

        return (
          <span key={i} className="relative mr-2 inline-block">
            <span className="opacity-15 select-none">{word}</span>
            <motion.span
              style={{ opacity }}
              className="absolute top-0 left-0 text-current"
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </MotionComponent>
  );
}
