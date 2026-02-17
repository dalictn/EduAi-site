import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Monitor,
  Code,
  Brain,
  Compass,
  Rocket,
} from 'lucide-react';

const pillars = [
  {
    icon: BookOpen,
    title: 'Academic Strengthening',
    description: 'Maths, Science, English support with CAPS-aligned approach.',
    color: 'blue',
  },
  {
    icon: Monitor,
    title: 'Digital Literacy',
    description: 'Microsoft Office, digital research, and cyber awareness.',
    color: 'green',
  },
  {
    icon: Code,
    title: 'Coding & Robotics',
    description: 'Programming fundamentals with hands-on learning.',
    color: 'orange',
  },
  {
    icon: Brain,
    title: 'AI Fundamentals',
    description: 'Age-appropriate AI exposure and ethical technology use.',
    color: 'blue',
  },
  {
    icon: Compass,
    title: 'Career Guidance',
    description: 'Industry exposure, mentorship, and pathway clarity.',
    color: 'green',
  },
  {
    icon: Rocket,
    title: 'Entrepreneurship',
    description: 'Innovation challenges and problem-solving skills.',
    color: 'orange',
  },
];

export default function Solution() {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-eduai-lighter overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/solution-students.jpg"
          alt="Students in STEM classroom"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-eduai-lighter via-eduai-lighter/95 to-eduai-lighter" />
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
                Our Solution
              </span>
              <span className="w-8 h-0.5 bg-eduai-green" />
            </div>
            <h2
              className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-eduai-dark leading-tight mb-6 transition-all duration-500 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              The EduAI STEM
              <span className="text-gradient"> Incubator Model</span>
            </h2>
            <p
              className={`text-lg text-eduai-medium leading-relaxed transition-all duration-500 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              A future-focused education ecosystem designed to strengthen academic performance, 
              build digital fluency, and unlock career pathways in scarce and critical skills sectors.
            </p>
          </div>

          {/* Center Hub */}
          <div
            className={`flex justify-center mb-12 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-brand flex items-center justify-center shadow-glow animate-pulse-glow">
                <div className="text-center text-white">
                  <span className="block font-heading font-bold text-sm">STEM & AI</span>
                  <span className="block text-xs opacity-80">Incubator</span>
                </div>
              </div>
              {/* Orbital Ring */}
              <div className="absolute inset-0 -m-4 border-2 border-dashed border-eduai-blue/20 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
            </div>
          </div>

          {/* Pillars Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className={`group bg-white rounded-2xl shadow-soft p-6 card-hover transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${400 + index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                      pillar.color === 'blue'
                        ? 'bg-eduai-blue/10'
                        : pillar.color === 'green'
                        ? 'bg-eduai-green/10'
                        : 'bg-eduai-orange/10'
                    }`}
                  >
                    <pillar.icon
                      className={`w-6 h-6 ${
                        pillar.color === 'blue'
                          ? 'text-eduai-blue'
                          : pillar.color === 'green'
                          ? 'text-eduai-green'
                          : 'text-eduai-orange'
                      }`}
                    />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-eduai-dark mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-eduai-light leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Delivery Model */}
          <div
            className={`mt-16 bg-white rounded-3xl shadow-card p-8 lg:p-10 transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <h3 className="font-heading font-bold text-xl text-eduai-dark text-center mb-8">
              Flexible Delivery Model
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'After-school', desc: 'Weekly sessions' },
                { title: 'Weekend', desc: 'Intensive workshops' },
                { title: 'Holiday Camps', desc: 'Bootcamp format' },
                { title: 'Mobile Labs', desc: 'Last-mile access' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="text-center p-4 rounded-xl bg-eduai-lighter"
                >
                  <h4 className="font-semibold text-eduai-dark mb-1">{item.title}</h4>
                  <p className="text-sm text-eduai-light">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
