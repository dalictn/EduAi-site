import { useEffect, useRef, useState } from 'react';
import { ArrowRight, MapPin, Users, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-hero"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating Circles */}
        <div
          className={`absolute top-20 left-10 w-64 h-64 rounded-full bg-eduai-blue/10 blur-3xl transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ animationDelay: '0.2s' }}
        />
        <div
          className={`absolute bottom-20 right-20 w-96 h-96 rounded-full bg-eduai-green/10 blur-3xl transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ animationDelay: '0.4s' }}
        />
        <div
          className={`absolute top-1/2 left-1/3 w-48 h-48 rounded-full bg-eduai-orange/5 blur-2xl transition-all duration-1000 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
          style={{ animationDelay: '0.6s' }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(eduai-dark 1px, transparent 1px), linear-gradient(90deg, eduai-dark 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Floating Geometric Shapes */}
        <div className="absolute top-32 right-1/4 w-8 h-8 border-2 border-eduai-blue/30 rounded-lg animate-float" style={{ animationDelay: '0s' }} />
        <div className="absolute bottom-40 left-1/4 w-6 h-6 bg-eduai-green/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-10 w-4 h-4 bg-eduai-orange/30 rotate-45 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-20 pt-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-7xl mx-auto">
          {/* Content */}
          <div className="relative z-10 order-2 lg:order-1">
            {/* Badge */}
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 shadow-soft mb-6 transition-all duration-700 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-eduai-green animate-pulse" />
              <span className="text-sm font-medium text-eduai-medium">
                Transforming Education in South Africa
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-eduai-dark leading-tight mb-6">
              <span
                className={`block transition-all duration-700 delay-100 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Empowering Future
              </span>
              <span
                className={`block transition-all duration-700 delay-200 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                Innovators Through
              </span>
              <span
                className={`block text-gradient transition-all duration-700 delay-300 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              >
                STEM & AI
              </span>
            </h1>

            {/* Subheadline */}
            <p
              className={`text-lg text-eduai-medium leading-relaxed mb-8 max-w-xl transition-all duration-700 delay-400 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Bridging the digital divide in South African education. We equip Grade 8-12 
              learners with critical skills for the Fourth Industrial Revolution.
            </p>

            {/* CTAs */}
            <div
              className={`flex flex-col sm:flex-row gap-4 mb-10 transition-all duration-700 delay-500 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <Button
                onClick={() => scrollToSection('#programmes')}
                size="lg"
                className="bg-gradient-brand hover:opacity-90 text-white font-semibold px-8 py-6 text-base transition-all duration-300 hover:shadow-glow group"
              >
                Explore Our Programmes
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                onClick={() => scrollToSection('#contact')}
                size="lg"
                variant="outline"
                className="border-2 border-eduai-dark/20 text-eduai-dark hover:bg-eduai-dark hover:text-white font-semibold px-8 py-6 text-base transition-all duration-300"
              >
                Partner With Us
              </Button>
            </div>

            {/* Stats */}
            <div
              className={`flex flex-wrap gap-6 transition-all duration-700 delay-600 ${
                isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-eduai-blue/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-eduai-blue" />
                </div>
                <div>
                  <p className="font-heading font-bold text-eduai-dark">9 Provinces</p>
                  <p className="text-sm text-eduai-light">National Reach</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-eduai-green/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-eduai-green" />
                </div>
                <div>
                  <p className="font-heading font-bold text-eduai-dark">Grade 8-12</p>
                  <p className="text-sm text-eduai-light">Target Group</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-eduai-orange/10 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-eduai-orange" />
                </div>
                <div>
                  <p className="font-heading font-bold text-eduai-dark">STEM + AI</p>
                  <p className="text-sm text-eduai-light">Future Skills</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div
            className={`relative order-1 lg:order-2 transition-all duration-1000 delay-300 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            <div className="relative">
              {/* Image Container */}
              <div className="relative rounded-3xl overflow-hidden shadow-elevated">
                <img
                  src="/images/hero-student.jpg"
                  alt="Student with laptop and books"
                  className="w-full h-auto object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-eduai-dark/20 to-transparent" />
              </div>

              {/* Floating Card */}
              <div
                className={`absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-card p-4 transition-all duration-700 delay-700 ${
                  isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-eduai-green/10 flex items-center justify-center">
                    <span className="text-2xl">🎓</span>
                  </div>
                  <div>
                    <p className="font-heading font-bold text-eduai-dark">500+</p>
                    <p className="text-sm text-eduai-light">Learners Empowered</p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 border-2 border-eduai-blue/20 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-eduai-green/10 rounded-full -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
