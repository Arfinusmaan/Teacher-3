import React, { useState } from 'react';
import { Users, Layers, Monitor, Play } from 'lucide-react';

const ApproachCard = ({ title, icon: Icon, description, methods, videoPreview }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="bg-theme-surface rounded-3xl p-8 shadow-lg border border-theme-border hover:shadow-2xl transition-all duration-500 hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-gradient-to-br from-theme-primary to-theme-secondary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Icon size={32} className="text-white" />
        </div>
        <h3 className="text-2xl font-bold text-theme-text">{title}</h3>
      </div>
      
      <div className="relative overflow-hidden rounded-2xl mb-6">
        {isHovered ? (
          <div className="h-48 bg-gradient-to-br from-theme-primary/20 to-theme-secondary/20 flex items-center justify-center">
            <div className="text-center">
              <Play size={48} className="text-theme-primary mx-auto mb-2" />
              <p className="text-theme-text font-semibold">Video Preview</p>
              <p className="text-sm text-theme-muted">{videoPreview}</p>
            </div>
          </div>
        ) : (
          <div className="h-48 bg-gradient-to-br from-theme-bg-start to-theme-bg-end flex items-center justify-center">
            <p className="text-theme-text-light text-center px-4">{description}</p>
          </div>
        )}
      </div>
      
      <div className="space-y-3">
        {methods.map((method, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="w-2 h-2 bg-theme-primary rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-theme-text-light">{method}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const PedagogyApproach = () => {
  const approaches = [
    {
      title: 'Active Learning',
      icon: Users,
      description: 'Engaging students through interactive discussions, collaborative projects, and hands-on activities that promote critical thinking and peer learning.',
      videoPreview: 'Interactive classroom session',
      methods: [
        'Socratic questioning techniques',
        'Peer-to-peer learning circles',
        'Project-based learning modules',
        'Real-world case study analysis'
      ]
    },
    {
      title: 'Interdisciplinary Teaching',
      icon: Layers,
      description: 'Breaking down silos between subjects to create meaningful connections and comprehensive understanding across multiple domains.',
      videoPreview: 'Cross-subject integration demo',
      methods: [
        'Cross-curricular project design',
        'Multi-perspective problem solving',
        'Integrated assessment methods',
        'Collaborative faculty partnerships'
      ]
    },
    {
      title: 'Digital Integration',
      icon: Monitor,
      description: 'Seamlessly incorporating educational technology to enhance learning outcomes and prepare students for the digital future.',
      videoPreview: 'EdTech classroom showcase',
      methods: [
        'Virtual reality learning experiences',
        'AI-powered personalized learning',
        'Digital portfolio development',
        'Online collaborative platforms'
      ]
    }
  ];

  return (
    <section className="py-24 bg-theme-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-theme-text mb-6">
            Teaching Philosophy
          </h2>
          <p className="text-xl text-theme-text-light max-w-3xl mx-auto">
            Three decades of educational innovation have shaped my approach to creating 
            transformative learning experiences that prepare students for tomorrow's challenges.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-3 gap-8">
          {approaches.map((approach, index) => (
            <ApproachCard key={index} {...approach} />
          ))}
        </div>
        
        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-gradient-to-r from-theme-primary to-theme-secondary text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
            Learn More About My Methods
          </button>
        </div>
      </div>
    </section>
  );
};

export default PedagogyApproach;