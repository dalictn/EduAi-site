import { useEffect, useRef, useState } from 'react';
import { Eye, Target, Heart, Lightbulb, Award, Shield } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Equity & Access',
    description: 'Education for all, regardless of background or geography.',
    color: 'blue',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Future-driven learning models aligned with technological advancement.',
    color: 'green',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'High-quality programme delivery and measurable learner outcomes.',
    color: 'orange',
  },
  {
    icon: Shield,
    title: 'Impact-Driven',
    description: 'Evidence-based interventions with robust monitoring and evaluation.',
    color: 'blue',
  },
];

export default function VisionMissionValues() {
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
      className="relative py-20 lg:py-32 bg-eduai-lighter overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(37, 99, 235, 0.1) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Vision Card */}
          <div
            className={`relative bg-white rounded-3xl shadow-card p-8 lg:p-12 mb-12 transition-all duration-700 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <div className="absolute -top-6 left-1/2 -translate-x-1/2">
              <div className="w-12 h-12 rounded-xl bg-gradient-brand flex items-center justify-center shadow-glow">
                <Eye className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="pt-6 text-center max-w-3xl mx-auto">
              <h3 className="text-sm font-semibold text-eduai-blue uppercase tracking-wider mb-4">
                Our Vision
              </h3>
              <p className="font-heading text-xl lg:text-2xl text-eduai-dark leading-relaxed">
                To become Africa's leading catalyst for youth transformation through 
                accessible, future-focused STEM and AI education.
              </p>
            </div>
          </div>

          {/* Mission & Values Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Mission Card */}
            <div
              className={`bg-white rounded-3xl shadow-card p-8 lg:p-10 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-eduai-green/10 flex items-center justify-center">
                  <Target className="w-7 h-7 text-eduai-green" />
                </div>
                <h3 className="font-heading font-bold text-xl text-eduai-dark">
                  Our Mission
                </h3>
              </div>
              <p className="text-eduai-medium leading-relaxed">
                To equip learners in under-resourced communities with critical STEM, digital, 
                and AI skills that unlock access to higher education, employability, 
                entrepreneurship, and global opportunities.
              </p>
            </div>

            {/* Values Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className={`bg-white rounded-2xl shadow-soft p-6 card-hover transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${
                      value.color === 'blue'
                        ? 'bg-eduai-blue/10'
                        : value.color === 'green'
                        ? 'bg-eduai-green/10'
                        : 'bg-eduai-orange/10'
                    }`}
                  >
                    <value.icon
                      className={`w-5 h-5 ${
                        value.color === 'blue'
                          ? 'text-eduai-blue'
                          : value.color === 'green'
                          ? 'text-eduai-green'
                          : 'text-eduai-orange'
                      }`}
                    />
                  </div>
                  <h4 className="font-heading font-semibold text-eduai-dark mb-2">
                    {value.title}
                  </h4>
                  <p className="text-sm text-eduai-light leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
