import React, { useEffect, useRef, useState } from 'react';
import { GraduationCap, Users, Book, Award, Star, Trophy } from 'lucide-react';

const TimelineItem = ({ item, index, isVisible }) => {
  const icons = {
    start: GraduationCap,
    promotion: Star,
    award: Award,
    achievement: Trophy,
    leadership: Users,
    research: Book
  };
  
  const Icon = icons[item.type] || GraduationCap;

  return (
    <div className={`flex items-center mb-16 transition-all duration-700 delay-${index * 100} ${
      isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
    }`}>
      <div className="flex-shrink-0 w-4 h-4 bg-theme-primary rounded-full border-4 border-theme-surface shadow-lg relative z-10">
        <div className="absolute -left-8 -top-8 w-20 h-20 bg-theme-primary rounded-full flex items-center justify-center text-white shadow-xl">
          <Icon size={24} />
        </div>
      </div>
      
      <div className="ml-16 bg-theme-surface rounded-2xl p-6 shadow-lg border border-theme-border hover:shadow-xl transition-all duration-300 hover:scale-102 w-full">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-theme-text">{item.title}</h3>
          <span className="text-theme-primary font-bold text-lg">{item.year}</span>
        </div>
        <p className="text-theme-text-light mb-2">{item.institution}</p>
        <p className="text-theme-muted">{item.description}</p>
        {item.achievements && (
          <ul className="mt-4 space-y-1">
            {item.achievements.map((achievement, i) => (
              <li key={i} className="text-sm text-theme-text-light flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-theme-primary rounded-full mt-2 flex-shrink-0"></span>
                {achievement}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

const TeachingTimeline = () => {
  const [visibleItems, setVisibleItems] = useState([]);
  const timelineRef = useRef();

  const timelineData = [
    {
      year: '1999',
      type: 'start',
      title: 'Assistant Professor',
      institution: 'Harvard University',
      description: 'Joined the Department of Educational Sciences as Assistant Professor',
      achievements: [
        'Developed innovative curriculum for cognitive psychology',
        'Established student mentorship program'
      ]
    },
    {
      year: '2003',
      type: 'promotion',
      title: 'Associate Professor',
      institution: 'Harvard University',
      description: 'Promoted to Associate Professor with tenure',
      achievements: [
        'Published first major research on learning methodologies',
        'Received Teaching Excellence Award'
      ]
    },
    {
      year: '2007',
      type: 'research',
      title: 'Research Director',
      institution: 'Harvard Educational Research Center',
      description: 'Appointed as Director of Educational Research',
      achievements: [
        'Led groundbreaking study on digital learning',
        'Secured $2.5M in research grants'
      ]
    },
    {
      year: '2012',
      type: 'promotion',
      title: 'Full Professor',
      institution: 'Harvard University',
      description: 'Promoted to Full Professor',
      achievements: [
        'Established international exchange program',
        'Published acclaimed textbook on modern pedagogy'
      ]
    },
    {
      year: '2018',
      type: 'leadership',
      title: 'Department Head',
      institution: 'Harvard University - Educational Sciences',
      description: 'Appointed as Head of Educational Sciences Department',
      achievements: [
        'Increased department ranking to #1 globally',
        'Launched innovative EdTech integration program'
      ]
    },
    {
      year: '2022',
      type: 'award',
      title: 'Lifetime Achievement Award',
      institution: 'International Education Association',
      description: 'Received Lifetime Achievement Award for Educational Excellence',
      achievements: [
        'Recognized for transformative contributions to education',
        'Featured keynote at global education summit'
      ]
    },
    {
      year: '2025',
      type: 'leadership',
      title: 'Dean of Academic Research',
      institution: 'Harvard University',
      description: 'Current role as Dean of Academic Research',
      achievements: [
        'Overseeing university-wide research initiatives',
        'Mentoring next generation of academic leaders'
      ]
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setVisibleItems(prev => [...new Set([...prev, parseInt(entry.target.dataset.index)])]);
          }
        });
      },
      { threshold: 0.3 }
    );

    const timelineItems = timelineRef.current?.querySelectorAll('[data-index]');
    timelineItems?.forEach(item => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-theme-bg-start to-theme-bg-end">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-5xl font-serif font-bold text-center text-theme-text mb-16">
          Academic Journey
        </h2>
        
        <div ref={timelineRef} className="relative">
          {/* Timeline Line */}
          <div className="absolute left-2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-theme-primary to-theme-secondary"></div>
          
          {timelineData.map((item, index) => (
            <div key={index} data-index={index}>
              <TimelineItem 
                item={item} 
                index={index}
                isVisible={visibleItems.includes(index)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeachingTimeline;