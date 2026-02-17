import { useEffect, useRef, useState } from 'react';
import { ArrowRight, GraduationCap, Cpu, Code2, Sprout, BookOpen, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const programmes = [
  {
    icon: GraduationCap,
    title: 'STEM Incubator',
    description: 'Comprehensive Grade 8-12 programme combining academic strengthening with digital skills.',
    features: ['Maths & Science', 'English Support', 'Digital Literacy'],
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    icon: Cpu,
    title: 'AI Bootcamps',
    description: 'Intensive artificial intelligence and digital skills training programmes.',
    features: ['AI Fundamentals', 'Ethical AI Use', 'ML Basics'],
    color: 'green',
    gradient: 'from-green-500 to-green-600',
  },
  {
    icon: Code2,
    title: 'Coding & Robotics',
    description: 'Hands-on technology camps teaching programming and robotics fundamentals.',
    features: ['Block Coding', 'Text-based Programming', 'Robotics Kits'],
    color: 'orange',
    gradient: 'from-orange-500 to-orange-600',
  },
  {
    icon: Sprout,
    title: 'SMART Agriculture',
    description: 'Agri-tech innovation labs combining agriculture with technology.',
    features: ['Agri-tech Tools', 'Sustainability', 'Innovation'],
    color: 'blue',
    gradient: 'from-blue-500 to-blue-600',
  },
  {
    icon: BookOpen,
    title: 'Matric Revision',
    description: 'Exam readiness programmes for Grade 12 learners.',
    features: ['Past Papers', 'Exam Techniques', 'Subject Mastery'],
    color: 'green',
    gradient: 'from-green-500 to-green-600',
  },
  {
    icon: Users,
    title: 'Teacher Upskilling',
    description: 'STEM and AI educator training and curriculum support.',
    features: ['STEM Methods', 'AI Integration', 'Digital Tools'],
    color: 'orange',
    gradient: 'from-orange-500 to-orange-600',
  },
];

export default function Programmes() {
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
      id="programmes"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-eduai-blue/5 to-transparent pointer-events-none" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
            <div>
              <div
                className={`inline-flex items-center gap-2 mb-4 transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
              >
                <span className="w-8 h-0.5 bg-eduai-blue" />
                <span className="text-sm font-semibold text-eduai-blue uppercase tracking-wider">
                  Our Programmes
                </span>
              </div>
              <h2
                className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-eduai-dark leading-tight transition-all duration-500 delay-100 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Comprehensive STEM &
                <span className="text-gradient"> AI Education</span>
              </h2>
            </div>
            <p
              className={`text-eduai-medium max-w-md transition-all duration-500 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Future-ready programmes designed to equip learners with the skills they need 
              for the Fourth Industrial Revolution.
            </p>
          </div>

          {/* Programmes Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programmes.map((programme, index) => (
              <div
                key={programme.title}
                className={`group relative bg-white rounded-2xl shadow-soft overflow-hidden card-hover transition-all duration-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${300 + index * 100}ms` }}
              >
                {/* Gradient Header */}
                <div className={`h-2 bg-gradient-to-r ${programme.gradient}`} />

                <div className="p-6">
                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${
                      programme.color === 'blue'
                        ? 'bg-eduai-blue/10'
                        : programme.color === 'green'
                        ? 'bg-eduai-green/10'
                        : 'bg-eduai-orange/10'
                    }`}
                  >
                    <programme.icon
                      className={`w-7 h-7 ${
                        programme.color === 'blue'
                          ? 'text-eduai-blue'
                          : programme.color === 'green'
                          ? 'text-eduai-green'
                          : 'text-eduai-orange'
                      }`}
                    />
                  </div>

                  {/* Content */}
                  <h3 className="font-heading font-bold text-xl text-eduai-dark mb-2">
                    {programme.title}
                  </h3>
                  <p className="text-eduai-medium text-sm leading-relaxed mb-4">
                    {programme.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {programme.features.map((feature) => (
                      <span
                        key={feature}
                        className={`text-xs font-medium px-3 py-1 rounded-full ${
                          programme.color === 'blue'
                            ? 'bg-eduai-blue/10 text-eduai-blue'
                            : programme.color === 'green'
                            ? 'bg-eduai-green/10 text-eduai-green'
                            : 'bg-eduai-orange/10 text-eduai-orange'
                        }`}
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <button className="flex items-center gap-2 text-sm font-semibold text-eduai-dark group-hover:text-eduai-blue transition-colors">
                    Learn More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div
            className={`mt-12 text-center transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <p className="text-eduai-medium mb-4">
              Interested in bringing our programmes to your school or community?
            </p>
            <Button
              size="lg"
              className="bg-gradient-brand hover:opacity-90 text-white font-semibold px-8 transition-all duration-300 hover:shadow-glow"
            >
              Request a Proposal
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
