import { useEffect, useRef, useState } from 'react';
import { TrendingDown, Monitor, Briefcase, Compass } from 'lucide-react';

const challenges = [
  {
    icon: TrendingDown,
    title: 'Poor STEM Performance',
    description: 'Mathematics, Science and English underperformance in public schools.',
    stat: '60%',
    statLabel: 'of learners struggle',
    color: 'blue',
  },
  {
    icon: Monitor,
    title: 'Limited Digital Access',
    description: 'No exposure to AI, coding, or robotics in under-resourced communities.',
    stat: '70%',
    statLabel: 'lack digital tools',
    color: 'green',
  },
  {
    icon: Briefcase,
    title: 'Youth Unemployment',
    description: 'Skills mismatches in the job market leading to high unemployment.',
    stat: '45%',
    statLabel: 'youth unemployment',
    color: 'orange',
  },
  {
    icon: Compass,
    title: 'Career Disconnect',
    description: 'Minimal STEM career exposure in disadvantaged communities.',
    stat: '80%',
    statLabel: 'no career guidance',
    color: 'blue',
  },
];

export default function Challenges() {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-eduai-dark via-eduai-dark to-eduai-blue-dark" />

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-eduai-blue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-eduai-green/10 rounded-full blur-3xl" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-16">
            <div>
              <div
                className={`inline-flex items-center gap-2 mb-4 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <span className="w-8 h-0.5 bg-eduai-orange" />
                <span className="text-sm font-semibold text-eduai-orange uppercase tracking-wider">
                  The Challenge
                </span>
              </div>
              <h2
                className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight transition-all duration-500 delay-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                The Challenges We Address
              </h2>
            </div>
            <div className="flex items-end">
              <p
                className={`text-lg text-white/70 leading-relaxed transition-all duration-500 delay-200 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                South Africa's education landscape faces critical gaps that perpetuate 
                inequality and restrict learners from participating in the digital economy.
              </p>
            </div>
          </div>

          {/* Challenge Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {challenges.map((challenge, index) => (
              <div
                key={challenge.title}
                className={`group relative bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/10 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${
                    challenge.color === 'blue'
                      ? 'bg-eduai-blue/20'
                      : challenge.color === 'green'
                      ? 'bg-eduai-green/20'
                      : 'bg-eduai-orange/20'
                  }`}
                >
                  <challenge.icon
                    className={`w-6 h-6 ${
                      challenge.color === 'blue'
                        ? 'text-eduai-blue'
                        : challenge.color === 'green'
                        ? 'text-eduai-green'
                        : 'text-eduai-orange'
                    }`}
                  />
                </div>

                {/* Stat */}
                <div className="mb-3">
                  <span className="font-heading font-bold text-3xl text-white">
                    {challenge.stat}
                  </span>
                  <span className="block text-sm text-white/50">{challenge.statLabel}</span>
                </div>

                {/* Content */}
                <h3 className="font-heading font-semibold text-white mb-2">
                  {challenge.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {challenge.description}
                </p>

                {/* Hover Glow */}
                <div
                  className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
                    challenge.color === 'blue'
                      ? 'shadow-glow'
                      : challenge.color === 'green'
                      ? 'shadow-glow-green'
                      : ''
                  }`}
                  style={{ boxShadow: `0 0 30px ${challenge.color === 'orange' ? 'rgba(249, 115, 22, 0.2)' : ''}` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
