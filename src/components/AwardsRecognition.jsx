import React, { useState } from 'react';
import { Award, Trophy, Star, Medal, Crown, Zap } from 'lucide-react';

const AwardCard = ({ award, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const icons = {
    teaching: Award,
    research: Trophy,
    leadership: Star,
    lifetime: Medal,
    innovation: Crown,
    excellence: Zap
  };
  
  const Icon = icons[award.type] || Award;

  return (
    <div 
      className={`bg-theme-surface rounded-2xl p-6 shadow-lg border transition-all duration-500 hover:scale-105 cursor-pointer ${
        isHovered ? 'border-yellow-400 shadow-2xl' : 'border-theme-border'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 150}ms` }}
    >
      <div className={`relative transition-all duration-300 ${isHovered ? 'transform scale-110' : ''}`}>
        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300 ${
          isHovered 
            ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 shadow-lg' 
            : 'bg-gradient-to-r from-theme-primary to-theme-secondary'
        }`}>
          <Icon size={24} className="text-white" />
        </div>
        
        {isHovered && (
          <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center animate-pulse">
            <Star size={12} className="text-yellow-800" />
          </div>
        )}
      </div>
      
      <h3 className="text-lg font-bold text-theme-text text-center mb-2">
        {award.title}
      </h3>
      <p className="text-theme-primary font-semibold text-center mb-2">
        {award.year}
      </p>
      <p className="text-theme-text-light text-center text-sm mb-3">
        {award.organization}
      </p>
      {isHovered && (
        <p className="text-theme-muted text-center text-xs animate-fade-in">
          {award.description}
        </p>
      )}
    </div>
  );
};

const AwardsRecognition = () => {
  const awards = [
    {
      title: 'Best Mentor Award',
      year: '2024',
      organization: 'Harvard University',
      type: 'teaching',
      description: 'Recognized for exceptional mentorship and student guidance'
    },
    {
      title: 'Lifetime Educator Medal',
      year: '2022',
      organization: 'International Education Association',
      type: 'lifetime',
      description: 'Lifetime achievement in educational excellence and innovation'
    },
    {
      title: 'Research Excellence Award',
      year: '2021',
      organization: 'American Educational Research Association',
      type: 'research',
      description: 'Outstanding contributions to educational research'
    },
    {
      title: 'Innovation in Teaching',
      year: '2020',
      organization: 'National Teaching Institute',
      type: 'innovation',
      description: 'Revolutionary approaches to modern pedagogy'
    },
    {
      title: 'Leadership Excellence',
      year: '2019',
      organization: 'Academic Leaders Council',
      type: 'leadership',
      description: 'Exceptional leadership in academic administration'
    },
    {
      title: 'Digital Education Pioneer',
      year: '2018',
      organization: 'EdTech Innovation Awards',
      type: 'innovation',
      description: 'Pioneering integration of technology in education'
    },
    {
      title: 'Faculty Excellence Award',
      year: '2017',
      organization: 'Harvard University',
      type: 'excellence',
      description: 'Outstanding performance in teaching and research'
    },
    {
      title: 'Outstanding Researcher',
      year: '2015',
      organization: 'Educational Psychology Society',
      type: 'research',
      description: 'Groundbreaking research in cognitive learning'
    },
    {
      title: 'Teacher of the Year',
      year: '2013',
      organization: 'New England Education Council',
      type: 'teaching',
      description: 'Exceptional dedication to student success'
    }
  ];

  const featuredAwards = awards.slice(0, 2);
  const otherAwards = awards.slice(2);

  return (
    <section className="py-24 bg-gradient-to-b from-theme-bg-start to-theme-bg-end">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-theme-text mb-6">
            Awards & Recognition
          </h2>
          <p className="text-xl text-theme-text-light max-w-3xl mx-auto">
            Three decades of dedication to educational excellence, recognized by 
            prestigious institutions and peer organizations worldwide.
          </p>
        </div>

        {/* Featured Awards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {featuredAwards.map((award, index) => (
            <div key={index} className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-3xl p-8 border-2 border-yellow-300 shadow-xl">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <Trophy size={32} className="text-white" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-3">{award.title}</h3>
                <p className="text-2xl font-bold text-yellow-600 mb-3">{award.year}</p>
                <p className="text-gray-700 font-semibold mb-3">{award.organization}</p>
                <p className="text-gray-600">{award.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Other Awards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {otherAwards.map((award, index) => (
            <AwardCard key={index + 2} award={award} index={index} />
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-gradient-to-r from-theme-primary to-theme-secondary text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
            View Full Recognition History
          </button>
        </div>
      </div>
    </section>
  );
};

export default AwardsRecognition;