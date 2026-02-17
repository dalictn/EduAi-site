import { GraduationCap, Facebook, Twitter, Linkedin, Instagram, Heart } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Programmes', href: '#programmes' },
  { name: 'Impact', href: '#impact' },
  { name: 'Partners', href: '#partners' },
  { name: 'Contact', href: '#contact' },
];

const programmes = [
  'STEM Incubator',
  'AI Bootcamps',
  'Coding & Robotics',
  'SMART Agriculture',
  'Matric Revision',
  'Teacher Upskilling',
];

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-eduai-dark overflow-hidden">
      {/* Wave Divider */}
      <div className="absolute top-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0,60 L0,30 Q360,0 720,30 T1440,30 L1440,60 Z"
            fill="#f8fafc"
          />
        </svg>
      </div>

      {/* Background Decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-64 h-64 bg-eduai-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-eduai-green/5 rounded-full blur-3xl" />
      </div>

      <div className="relative pt-24 pb-8">
        <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-12">
          <div className="max-w-7xl mx-auto">
            {/* Main Footer Content */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
              {/* Brand */}
              <div className="sm:col-span-2 lg:col-span-1">
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('#home');
                  }}
                  className="flex items-center gap-2 mb-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-brand flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-white" />
                  </div>
                  <span className="font-heading font-bold text-xl text-white">
                    EduAI<span className="text-eduai-blue">.</span>
                  </span>
                </a>
                <p className="text-white/60 leading-relaxed mb-6">
                  Empowering future innovators through STEM and AI education. 
                  Bridging the digital divide in South African schools.
                </p>
                {/* Social Links */}
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/60 hover:bg-eduai-blue hover:text-white transition-all duration-300"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-heading font-semibold text-white mb-4">
                  Quick Links
                </h4>
                <ul className="space-y-3">
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection(link.href);
                        }}
                        className="text-white/60 hover:text-eduai-blue transition-colors duration-200"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Programmes */}
              <div>
                <h4 className="font-heading font-semibold text-white mb-4">
                  Programmes
                </h4>
                <ul className="space-y-3">
                  {programmes.map((programme) => (
                    <li key={programme}>
                      <span className="text-white/60">{programme}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h4 className="font-heading font-semibold text-white mb-4">
                  Contact
                </h4>
                <ul className="space-y-3 text-white/60">
                  <li>info@edu-ai.co.za</li>
                  <li>073 357 0003</li>
                  <li>
                    4 The Arena, Capitall Hill<br />
                    Commercial Park, Midrand<br />
                    1685, South Africa
                  </li>
                </ul>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/10 pt-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-white/40 text-sm text-center sm:text-left">
                  © {new Date().getFullYear()} EduAI Africa. All rights reserved.
                </p>
                <p className="text-white/40 text-sm flex items-center gap-1">
                  Made with <Heart className="w-4 h-4 text-eduai-orange fill-eduai-orange" /> for Africa's youth
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
