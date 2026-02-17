import { useEffect, useRef, useState } from 'react';
import { MapPin, Users, Truck } from 'lucide-react';

const stats = [
  {
    icon: MapPin,
    value: 'All 9 Provinces',
    label: 'National reach across South Africa',
    color: 'blue',
  },
  {
    icon: Users,
    value: 'Grade 8-12 Focus',
    label: 'Critical development years',
    color: 'green',
  },
  {
    icon: Truck,
    value: 'Mobile Labs',
    label: 'Last-mile access to STEM',
    color: 'orange',
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-eduai-blue/5 to-transparent pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl mx-auto">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-3xl overflow-hidden shadow-elevated">
                <img
                  src="/images/about-students.jpg"
                  alt="Students collaborating"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating Stats Cards */}
              {stats.map((stat, index) => (
                <div
                  key={stat.value}
                  className={`absolute bg-white rounded-xl shadow-card p-4 transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{
                    transitionDelay: `${600 + index * 150}ms`,
                    ...(index === 0 && { top: '-20px', right: '-20px' }),
                    ...(index === 1 && { bottom: '40px', left: '-30px' }),
                    ...(index === 2 && { bottom: '-20px', right: '20px' }),
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        stat.color === 'blue'
                          ? 'bg-eduai-blue/10'
                          : stat.color === 'green'
                          ? 'bg-eduai-green/10'
                          : 'bg-eduai-orange/10'
                      }`}
                    >
                      <stat.icon
                        className={`w-5 h-5 ${
                          stat.color === 'blue'
                            ? 'text-eduai-blue'
                            : stat.color === 'green'
                            ? 'text-eduai-green'
                            : 'text-eduai-orange'
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-heading font-bold text-sm text-eduai-dark">
                        {stat.value}
                      </p>
                      <p className="text-xs text-eduai-light">{stat.label}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Decorative */}
              <div className="absolute -z-10 -bottom-6 -left-6 w-full h-full rounded-3xl bg-eduai-blue/10" />
            </div>
          </div>

          {/* Content Side */}
          <div className="lg:pl-8">
            {/* Section Label */}
            <div
              className={`inline-flex items-center gap-2 mb-4 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="w-8 h-0.5 bg-eduai-blue" />
              <span className="text-sm font-semibold text-eduai-blue uppercase tracking-wider">
                About Us
              </span>
            </div>

            {/* Headline */}
            <h2
              className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-eduai-dark leading-tight mb-6 transition-all duration-500 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Building Africa's
              <span className="text-gradient"> Digital Workforce</span>
            </h2>

            {/* Body */}
            <div
              className={`space-y-4 text-eduai-medium leading-relaxed transition-all duration-500 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <p>
                EduAI Africa is a future-focused education company dedicated to transforming 
                access to STEM and AI education in under-resourced communities across South Africa.
              </p>
              <p>
                We exist to bridge the digital divide, accelerate academic success, and prepare 
                young people for meaningful participation in the Fourth Industrial Revolution.
              </p>
            </div>

            {/* Key Points */}
            <div
              className={`mt-8 space-y-4 transition-all duration-500 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              {[
                'Structured, scalable STEM Incubator Programmes',
                'Grade 8-12 learner development focus',
                'Mobile STEM labs for last-mile access',
                'CAPS-aligned, industry-relevant curriculum',
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-eduai-green/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-3 h-3 text-eduai-green"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="text-eduai-dark font-medium">{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
