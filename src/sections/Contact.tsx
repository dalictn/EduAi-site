import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'info@edu-ai.co.za',
    href: 'mailto:info@edu-ai.co.za',
    color: 'blue',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '073 357 0003',
    href: 'tel:+27733570003',
    color: 'green',
  },
  {
    icon: MapPin,
    label: 'Address',
    value: '4 The Arena, Capitall Hill Commercial Park, Halfway House, Midrand 1685',
    href: '#',
    color: 'orange',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', organization: '', message: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-eduai-lighter overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-eduai-blue/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-eduai-green/5 to-transparent" />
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
              <span className="w-8 h-0.5 bg-eduai-blue" />
              <span className="text-sm font-semibold text-eduai-blue uppercase tracking-wider">
                Contact Us
              </span>
              <span className="w-8 h-0.5 bg-eduai-blue" />
            </div>
            <h2
              className={`font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-eduai-dark leading-tight mb-6 transition-all duration-500 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Get In Touch
            </h2>
            <p
              className={`text-lg text-eduai-medium leading-relaxed transition-all duration-500 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Ready to transform education together? Let's discuss how we can partner 
              to empower the next generation of innovators.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={info.label}
                  href={info.href}
                  className={`group flex items-start gap-4 bg-white rounded-2xl shadow-soft p-6 card-hover transition-all duration-500 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${
                      info.color === 'blue'
                        ? 'bg-eduai-blue/10'
                        : info.color === 'green'
                        ? 'bg-eduai-green/10'
                        : 'bg-eduai-orange/10'
                    }`}
                  >
                    <info.icon
                      className={`w-6 h-6 ${
                        info.color === 'blue'
                          ? 'text-eduai-blue'
                          : info.color === 'green'
                          ? 'text-eduai-green'
                          : 'text-eduai-orange'
                      }`}
                    />
                  </div>
                  <div>
                    <p className="text-sm text-eduai-light mb-1">{info.label}</p>
                    <p className="font-medium text-eduai-dark group-hover:text-eduai-blue transition-colors">
                      {info.value}
                    </p>
                  </div>
                </a>
              ))}

              {/* Social Links */}
              <div
                className={`bg-white rounded-2xl shadow-soft p-6 transition-all duration-700 delay-500 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <p className="text-sm text-eduai-light mb-4">Follow Us</p>
                <div className="flex gap-3">
                  {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                    <button
                      key={social}
                      className="w-10 h-10 rounded-lg bg-eduai-lighter flex items-center justify-center hover:bg-eduai-blue hover:text-white transition-colors duration-300"
                      title={social}
                    >
                      <span className="text-xs font-semibold">{social[0]}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div
              className={`lg:col-span-3 bg-white rounded-3xl shadow-card p-8 lg:p-10 transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
              }`}
            >
              {isSubmitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-eduai-green/10 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-eduai-green" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-eduai-dark mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-eduai-medium">
                    Thank you for reaching out. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-eduai-dark mb-2">
                        Your Name
                      </label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="h-12 border-eduai-border focus:border-eduai-blue focus:ring-eduai-blue/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-eduai-dark mb-2">
                        Email Address
                      </label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="h-12 border-eduai-border focus:border-eduai-blue focus:ring-eduai-blue/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-eduai-dark mb-2">
                      Organization (Optional)
                    </label>
                    <Input
                      name="organization"
                      value={formData.organization}
                      onChange={handleChange}
                      placeholder="Company or School Name"
                      className="h-12 border-eduai-border focus:border-eduai-blue focus:ring-eduai-blue/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-eduai-dark mb-2">
                      Message
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your interest in partnering with EduAI Africa..."
                      required
                      rows={5}
                      className="border-eduai-border focus:border-eduai-blue focus:ring-eduai-blue/20 resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-gradient-brand hover:opacity-90 text-white font-semibold h-12 transition-all duration-300 hover:shadow-glow"
                  >
                    Send Message
                    <Send className="ml-2 w-5 h-5" />
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
