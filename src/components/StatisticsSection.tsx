import { useEffect, useState, useRef } from 'react';

interface CounterProps {
  end: number;
  suffix?: string;
  duration?: number;
}

function Counter({ end, suffix = '', duration = 1500 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef}>
      {count}
      {suffix}
    </span>
  );
}

export default function StatisticsSection() {
  const stats = [
    { number: 5, suffix: '+', label: 'Global Locations' },
    { number: 50, suffix: '+', label: 'Successful Projects' },
    { number: 100, suffix: '+', label: 'Skilled IT Professionals' },
  ];

  return (
    <section className="bg-white py-16 border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 divide-y sm:divide-y-0 lg:divide-x divide-gray-100">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center justify-center p-6 text-center group transition-all duration-300"
            >
              <h3 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0b1422] mb-2 group-hover:scale-105 transition-transform duration-300">
                <Counter end={stat.number} suffix={stat.suffix} />
              </h3>
              <h6 className="text-xs md:text-sm font-semibold uppercase tracking-wider text-gray-500">
                {stat.label}
              </h6>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
