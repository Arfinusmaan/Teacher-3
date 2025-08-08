import React, { useState, useEffect } from 'react';
import { Book, Users, Award, Calendar, Globe, Microscope, Calculator, Atom } from 'lucide-react';

const FloatingSymbol = ({ icon: Icon, delay = 0, radius = 100 }) => {
  const [position, setPosition] = useState({ x: 0, y: 0, rotate: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const time = Date.now() * 0.001 + delay;
      const x = Math.cos(time * 0.5) * radius;
      const y = Math.sin(time * 0.3) * radius * 0.6;
      const rotate = time * 20;
      setPosition({ x, y, rotate });
    }, 16);

    return () => clearInterval(interval);
  }, [delay, radius]);

  return (
    <div
      className="absolute text-theme-primary opacity-20 hover:opacity-60 transition-all duration-500"
      style={{
        transform: `translate(${position.x}px, ${position.y}px) rotate(${position.rotate}deg)`,
        left: '50%',
        top: '50%'
      }}
    >
      <Icon size={32} />
    </div>
  );
};

const HeroSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-theme-bg-start to-theme-bg-end">
      {/* Floating Symbols */}
      <div className="absolute inset-0">
        <FloatingSymbol icon={Calculator} delay={0} radius={120} />
        <FloatingSymbol icon={Microscope} delay={1} radius={150} />
        <FloatingSymbol icon={Globe} delay={2} radius={100} />
        <FloatingSymbol icon={Atom} delay={3} radius={130} />
        <FloatingSymbol icon={Book} delay={4} radius={110} />
        <FloatingSymbol icon={Award} delay={5} radius={140} />
      </div>

      {/* Professor Silhouette */}
      <div className="absolute left-1/4 top-1/2 transform -translate-y-1/2 opacity-10 animate-float">
        <div className="w-64 h-64 bg-theme-primary rounded-full blur-xl animate-glow"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className={`transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-theme-text mb-6 animate-slide-in-up">
            <span className="bg-gradient-to-r from-theme-primary to-theme-secondary bg-clip-text text-transparent">
              Guiding Minds
            </span>
            <span className="block text-theme-text">Building Futures</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-theme-text-light mb-12 font-light animate-slide-in-up stagger-2">
            30+ years of teaching, mentoring, and academic research
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-in-up stagger-3">
            <button className="px-8 py-4 bg-theme-primary text-white rounded-lg font-semibold hover:bg-theme-primary-dark transform hover:scale-105 transition-all duration-300 shadow-lg hover-lift animate-glow">
              Explore Profile
            </button>
            <button className="px-8 py-4 border-2 border-theme-primary text-theme-primary rounded-lg font-semibold hover:bg-theme-primary hover:text-white transform hover:scale-105 transition-all duration-300 hover-lift">
              Book a Seminar
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce animate-fade-in stagger-4">
        <div className="w-1 h-16 bg-gradient-to-b from-theme-primary to-transparent rounded-full"></div>
      </div>
    </section>
  );
};

export default HeroSection;