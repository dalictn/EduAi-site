import { useEffect, useRef, useState } from 'react';
import { TrendingUp, Award, Users, GraduationCap } from 'lucide-react';

const impactStats = [
  {
    icon: TrendingUp,
    value: 85,
    suffix: '%',
    label: 'Improved Pass Rates',
    description: 'Mathematics, Science & English performance',
    color: 'blue',
  },
  {
    icon: Award,
    value: 500,
    suffix: '+',
    label: 'Digital Certifications',
    description: 'Learners with certified digital skills',
    color: 'green',
  },
  {
    icon: Users,
    value: 90,
    suffix: '%',
    label: 'STEM Confidence',
    description: 'Increased learner confidence & uptake',
    color: 'orange',
  },
  {
    icon: GraduationCap,
    value: 75,
    suffix: '%',
    label: 'Career Pathways',
    description: 'Access to bursaries & higher education',
    color: 'blue',
  },
];

function AnimatedCounter({
  value,
  suffix,
  isVisible,
}: {
  value: number;
  suffix: string;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    const duration = 2000;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function (ease-out-expo)
      const easeOut = 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeOut * value));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, value]);

  return (
    <span className="font-heading font-bold text-4xl lg:text-5xl text-white">
      {count}
      {suffix}
    </span>
  );
}

export default function Impact() {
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
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative py-20 lg:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-eduai-blue via-eduai-blue-dark to-eduai-dark" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-eduai-green/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div
              className={`inline-flex items-center gap-2 mb-4 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="w-8 h-0.5 bg-eduai-green" />
              <span className="text-sm font-semibold text-eduai-green uppercase tracking-wider">
                Our Impact
              </span>
              <span className="w-8 h-0.5 bg-eduai-green" />
            </div>
            <h2
              className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight mb-6 transition-all duration-500 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Measurable Impact
            </h2>
            <p
              className={`text-lg text-white/70 leading-relaxed transition-all duration-500 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              We track what matters — real outcomes for real learners. Our impact framework 
              ensures transparency and accountability.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`group relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/15 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 ${
                    stat.color === 'blue'
                      ? 'bg-eduai-blue/30'
                      : stat.color === 'green'
                      ? 'bg-eduai-green/30'
                      : 'bg-eduai-orange/30'
                  }`}
                >
                  <stat.icon
                    className={`w-7 h-7 ${
                      stat.color === 'blue'
                        ? 'text-eduai-blue-light'
                        : stat.color === 'green'
                        ? 'text-eduai-green-light'
                        : 'text-eduai-orange'
                    }`}
                  />
                </div>

                {/* Counter */}
                <div className="mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    isVisible={isVisible}
                  />
                </div>

                {/* Label */}
                <h3 className="font-heading font-semibold text-white mb-2">
                  {stat.label}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {stat.description}
                </p>

                {/* Progress Ring */}
                <div className="absolute top-6 right-6">
                  <svg className="w-12 h-12 transform -rotate-90">
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="3"
                    />
                    <circle
                      cx="24"
                      cy="24"
                      r="20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={`${(stat.value / 100) * 125.6} 125.6`}
                      className={`transition-all duration-1000 ${
                        stat.color === 'blue'
                          ? 'text-eduai-blue'
                          : stat.color === 'green'
                          ? 'text-eduai-green'
                          : 'text-eduai-orange'
                      }`}
                      style={{
                        transitionDelay: `${500 + index * 100}ms`,
                        opacity: isVisible ? 1 : 0,
                      }}
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Statement */}
          <div
            className={`mt-12 text-center transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-white/60 max-w-2xl mx-auto">
              Our reporting structures align with corporate ESG metrics and government 
              compliance requirements, ensuring transparent and measurable outcomes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
