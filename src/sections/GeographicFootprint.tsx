import { useEffect, useRef, useState } from 'react';
import { MapPin, School, Truck } from 'lucide-react';

const provinces = [
  { name: 'Western Cape', x: 15, y: 75 },
  { name: 'Northern Cape', x: 25, y: 60 },
  { name: 'Eastern Cape', x: 40, y: 75 },
  { name: 'Free State', x: 45, y: 55 },
  { name: 'North West', x: 35, y: 40 },
  { name: 'Gauteng', x: 50, y: 35 },
  { name: 'Mpumalanga', x: 60, y: 35 },
  { name: 'Limpopo', x: 55, y: 20 },
  { name: 'KwaZulu-Natal', x: 65, y: 55 },
];

export default function GeographicFootprint() {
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
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-eduai-lighter to-white" />

      <div className="relative w-full px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div
              className={`inline-flex items-center gap-2 mb-4 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="w-8 h-0.5 bg-eduai-blue" />
              <span className="text-sm font-semibold text-eduai-blue uppercase tracking-wider">
                Geographic Footprint
              </span>
              <span className="w-8 h-0.5 bg-eduai-blue" />
            </div>
            <h2
              className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-eduai-dark leading-tight mb-6 transition-all duration-500 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              National Reach,
              <span className="text-gradient"> Local Impact</span>
            </h2>
            <p
              className={`text-lg text-eduai-medium leading-relaxed transition-all duration-500 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              EduAI Africa operates across all nine provinces, ensuring last-mile access 
              to high-impact STEM and AI education.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Map */}
            <div
              className={`relative transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
              }`}
            >
              <div className="relative aspect-square max-w-lg mx-auto">
                {/* South Africa Map SVG */}
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full"
                  style={{ filter: 'drop-shadow(0 10px 30px rgba(0,0,0,0.1))' }}
                >
                  {/* Map Outline - Simplified South Africa */}
                  <path
                    d="M20,80 Q15,70 20,60 Q18,50 25,40 Q22,30 30,20 Q35,15 45,18 Q55,12 65,15 Q75,10 85,20 Q90,30 85,40 Q88,50 80,60 Q82,70 75,80 Q70,88 60,85 Q50,90 40,85 Q30,88 25,80 Z"
                    fill="url(#mapGradient)"
                    stroke="#2563eb"
                    strokeWidth="0.5"
                    className={`transition-all duration-1000 ${
                      isVisible ? 'opacity-100' : 'opacity-0'
                    }`}
                    style={{
                      strokeDasharray: 1000,
                      strokeDashoffset: isVisible ? 0 : 1000,
                      transition: 'stroke-dashoffset 2s ease-out, opacity 0.5s ease',
                    }}
                  />
                  
                  {/* Gradient Definition */}
                  <defs>
                    <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#dbeafe" />
                      <stop offset="100%" stopColor="#dcfce7" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Province Markers */}
                {provinces.map((province, index) => (
                  <div
                    key={province.name}
                    className={`absolute transition-all duration-500 ${
                      isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
                    }`}
                    style={{
                      left: `${province.x}%`,
                      top: `${province.y}%`,
                      transitionDelay: `${800 + index * 100}ms`,
                    }}
                  >
                    {/* Pulse Ring */}
                    <div className="absolute inset-0 -m-2">
                      <div className="w-4 h-4 rounded-full bg-eduai-blue/30 animate-ping" style={{ animationDuration: '2s' }} />
                    </div>
                    {/* Marker */}
                    <div className="relative w-3 h-3 rounded-full bg-eduai-blue border-2 border-white shadow-md" />
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-eduai-dark text-white text-xs rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                      {province.name}
                    </div>
                  </div>
                ))}

                {/* Decorative */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-eduai-green/10 rounded-full -z-10" />
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-eduai-blue/10 rounded-full -z-10" />
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-6">
              {[
                {
                  icon: MapPin,
                  value: '9',
                  label: 'Provinces Covered',
                  description: 'Operating nationally across all provinces in South Africa',
                  color: 'blue',
                },
                {
                  icon: School,
                  value: '50+',
                  label: 'School-Based Hubs',
                  description: 'Dedicated learning centres in partner schools',
                  color: 'green',
                },
                {
                  icon: Truck,
                  value: '10+',
                  label: 'Mobile Learning Units',
                  description: 'Bringing STEM labs to rural and township communities',
                  color: 'orange',
                },
              ].map((stat, index) => (
                <div
                  key={stat.label}
                  className={`flex items-start gap-6 bg-white rounded-2xl shadow-soft p-6 card-hover transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                  }`}
                  style={{ transitionDelay: `${500 + index * 150}ms` }}
                >
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      stat.color === 'blue'
                        ? 'bg-eduai-blue/10'
                        : stat.color === 'green'
                        ? 'bg-eduai-green/10'
                        : 'bg-eduai-orange/10'
                    }`}
                  >
                    <stat.icon
                      className={`w-8 h-8 ${
                        stat.color === 'blue'
                          ? 'text-eduai-blue'
                          : stat.color === 'green'
                          ? 'text-eduai-green'
                          : 'text-eduai-orange'
                      }`}
                    />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="font-heading font-bold text-3xl text-eduai-dark">
                        {stat.value}
                      </span>
                      <span className="font-heading font-semibold text-lg text-eduai-medium">
                        {stat.label}
                      </span>
                    </div>
                    <p className="text-eduai-light">{stat.description}</p>
                  </div>
                </div>
              ))}

              {/* Description */}
              <div
                className={`bg-gradient-to-r from-eduai-blue/5 to-eduai-green/5 rounded-2xl p-6 transition-all duration-700 delay-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <p className="text-eduai-medium leading-relaxed">
                  Through school-based hubs, community learning centres, and mobile STEM 
                  laboratories, we ensure last-mile access to high-impact STEM and AI education. 
                  Our blended learning model enables us to expand into rural and township 
                  communities while maintaining consistent programme quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
