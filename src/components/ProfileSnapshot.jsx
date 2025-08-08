import React, { useState, useEffect, useRef } from 'react';
import { QrCode, Mail, Phone, MapPin } from 'lucide-react';

const CounterAnimation = ({ end, duration = 2000, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let start = 0;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isVisible, end, duration]);

  return (
    <span ref={ref} className="font-bold text-theme-primary">
      {prefix}{count}{suffix}
    </span>
  );
};

const ProfileSnapshot = () => {
  const facts = [
    { label: 'Years of Experience', value: 30, suffix: '+' },
    { label: 'Subjects Taught', value: 12, suffix: '+' },
    { label: 'Research Publications', value: 85, suffix: '+' },
    { label: 'Awards Received', value: 15, suffix: '+' },
    { label: 'Students Mentored', value: 2500, suffix: '+' },
    { label: 'Conference Presentations', value: 120, suffix: '+' }
  ];

  return (
    <section className="py-24 bg-theme-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-theme-surface to-theme-bg-start rounded-3xl p-8 shadow-2xl border border-theme-border">
              <div className="text-center">
                <div className="w-48 h-48 mx-auto mb-6 relative">
                  <img
                    src="https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg"
                    alt="Professor Profile"
                    className="w-full h-full object-cover rounded-full border-4 border-theme-primary shadow-lg"
                  />
                  <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-theme-success rounded-full flex items-center justify-center border-4 border-white">
                    <QrCode size={24} className="text-white" />
                  </div>
                </div>
                
                <h2 className="text-3xl font-serif font-bold text-theme-text mb-2">
                  Dr. Elena Richardson
                </h2>
                <p className="text-theme-text-light mb-4">Professor of Educational Sciences</p>
                <p className="text-theme-muted mb-6">Dean of Academic Research</p>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-center gap-2">
                    <Mail size={16} className="text-theme-primary" />
                    <span className="text-theme-text">elena.richardson@university.edu</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Phone size={16} className="text-theme-primary" />
                    <span className="text-theme-text">+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin size={16} className="text-theme-primary" />
                    <span className="text-theme-text">Harvard University, Cambridge</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Facts */}
          <div>
            <h2 className="text-4xl font-serif font-bold text-theme-text mb-12 text-center lg:text-left">
              Academic Excellence
            </h2>
            
            <div className="grid grid-cols-2 gap-8">
              {facts.map((fact, index) => (
                <div key={index} className="text-center p-6 bg-theme-bg-start rounded-2xl hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="text-3xl font-bold mb-2">
                    <CounterAnimation 
                      end={fact.value} 
                      suffix={fact.suffix}
                      duration={2000 + index * 200}
                    />
                  </div>
                  <p className="text-theme-text-light font-medium">{fact.label}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-12 text-center lg:text-left">
              <button className="px-8 py-3 bg-gradient-to-r from-theme-primary to-theme-secondary text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                View Full CV
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSnapshot;