import { useEffect, useRef, useState } from 'react';
import { Building2, Landmark, GraduationCap, University, HeartHandshake, Cpu } from 'lucide-react';

const partners = [
  {
    icon: Building2,
    title: 'Corporate CSI & ESG',
    description: 'Corporate Social Investment and Environmental, Social, Governance programmes',
    color: 'blue',
  },
  {
    icon: Landmark,
    title: 'Government',
    description: 'National and provincial government departments',
    color: 'green',
  },
  {
    icon: GraduationCap,
    title: 'SETAs & TVET Colleges',
    description: 'Sector Education Training Authorities and technical colleges',
    color: 'orange',
  },
  {
    icon: University,
    title: 'Universities',
    description: 'Higher education institutions and research partners',
    color: 'blue',
  },
  {
    icon: HeartHandshake,
    title: 'NGOs & Communities',
    description: 'Non-profit organizations and community groups',
    color: 'green',
  },
  {
    icon: Cpu,
    title: 'Technology Partners',
    description: 'Innovation and technology companies',
    color: 'orange',
  },
];

export default function Partnerships() {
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
      id="partners"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-eduai-lighter overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(37, 99, 235, 0.15) 1px, transparent 0)`,
            backgroundSize: '48px 48px',
          }}
        />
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
                Partnerships
              </span>
              <span className="w-8 h-0.5 bg-eduai-green" />
            </div>
            <h2
              className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-eduai-dark leading-tight mb-6 transition-all duration-500 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Strategic
              <span className="text-gradient"> Partnerships</span>
            </h2>
            <p
              className={`text-lg text-eduai-medium leading-relaxed transition-all duration-500 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              We collaborate with forward-thinking organizations to scale sustainable, 
              measurable education impact across South Africa.
            </p>
          </div>

          {/* Partners Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner, index) => (
              <div
                key={partner.title}
                className={`group bg-white rounded-2xl shadow-soft p-8 card-hover transition-all duration-500 ${
                  isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${300 + index * 80}ms` }}
              >
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110 ${
                    partner.color === 'blue'
                      ? 'bg-eduai-blue/10'
                      : partner.color === 'green'
                      ? 'bg-eduai-green/10'
                      : 'bg-eduai-orange/10'
                  }`}
                >
                  <partner.icon
                    className={`w-8 h-8 ${
                      partner.color === 'blue'
                        ? 'text-eduai-blue'
                        : partner.color === 'green'
                        ? 'text-eduai-green'
                        : 'text-eduai-orange'
                    }`}
                  />
                </div>

                <h3 className="font-heading font-bold text-xl text-eduai-dark mb-3">
                  {partner.title}
                </h3>
                <p className="text-eduai-medium leading-relaxed">
                  {partner.description}
                </p>
              </div>
            ))}
          </div>

          {/* Partnership Benefits */}
          <div
            className={`mt-16 bg-white rounded-3xl shadow-card p-8 lg:p-10 transition-all duration-700 delay-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-heading font-bold text-2xl text-eduai-dark mb-4">
                  Why Partner With EduAI Africa?
                </h3>
                <p className="text-eduai-medium leading-relaxed mb-6">
                  Our partnerships deliver measurable social return on investment (SROI), 
                  youth employability outcomes, and long-term community impact.
                </p>
                <div className="space-y-3">
                  {[
                    'High-impact social return on investment',
                    'Strong alignment with ESG and CSI objectives',
                    'Youth employability and scarce-skills development',
                    'Proven, scalable and future-ready education model',
                    'Transparent reporting and measurable outcomes',
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-eduai-green/20 flex items-center justify-center flex-shrink-0">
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
                      <span className="text-eduai-dark font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gradient-to-br from-eduai-blue/5 to-eduai-green/5 rounded-2xl p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-brand flex items-center justify-center mx-auto mb-6 shadow-glow">
                  <HeartHandshake className="w-10 h-10 text-white" />
                </div>
                <h4 className="font-heading font-bold text-xl text-eduai-dark mb-2">
                  Ready to Partner?
                </h4>
                <p className="text-eduai-medium mb-6">
                  Let's co-create the digital workforce of tomorrow.
                </p>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 bg-gradient-brand text-white font-semibold px-6 py-3 rounded-lg hover:opacity-90 transition-all duration-300 hover:shadow-glow"
                >
                  Become a Partner
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
