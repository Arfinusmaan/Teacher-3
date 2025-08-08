import React, { useState, useEffect } from 'react';
import { Quote, MapPin, Briefcase, GraduationCap } from 'lucide-react';

const WorldMap = ({ students }) => {
  const [activeStudent, setActiveStudent] = useState(null);

  return (
    <div className="relative bg-theme-bg-start rounded-2xl p-8 h-96 overflow-hidden">
      <h3 className="text-xl font-bold text-theme-text mb-6 text-center">
        Where My Students Are Now
      </h3>
      
      {/* Simplified world map representation */}
      <div className="relative w-full h-full bg-gradient-to-br from-theme-primary/10 to-theme-secondary/10 rounded-xl">
        {students.map((student, index) => (
          <div
            key={index}
            className={`absolute w-3 h-3 bg-theme-primary rounded-full cursor-pointer transition-all duration-300 hover:scale-150 ${
              activeStudent === index ? 'scale-150 bg-theme-secondary' : ''
            }`}
            style={{
              left: `${student.coordinates.x}%`,
              top: `${student.coordinates.y}%`,
              animation: `pulse 2s infinite ${index * 0.5}s`
            }}
            onMouseEnter={() => setActiveStudent(index)}
            onMouseLeave={() => setActiveStudent(null)}
          >
            {activeStudent === index && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-theme-surface p-3 rounded-lg shadow-lg border border-theme-border whitespace-nowrap z-10">
                <p className="font-semibold text-theme-text">{student.name}</p>
                <p className="text-sm text-theme-text-light">{student.position}</p>
                <p className="text-xs text-theme-muted">{student.location}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="absolute bottom-4 left-4 text-sm text-theme-muted">
        <p>{students.length} mentees worldwide</p>
      </div>
    </div>
  );
};

const TestimonialCard = ({ testimonial, index }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), index * 200);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <div className={`bg-theme-surface rounded-2xl p-6 shadow-lg border border-theme-border hover:shadow-xl transition-all duration-500 ${
      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
    }`}>
      <div className="flex items-start gap-4">
        <Quote size={32} className="text-theme-primary flex-shrink-0 mt-2" />
        <div>
          <p className="text-theme-text-light mb-4 italic">"{testimonial.quote}"</p>
          <div className="flex items-center gap-4">
            <img
              src={testimonial.photo}
              alt={testimonial.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h4 className="font-bold text-theme-text">{testimonial.name}</h4>
              <p className="text-theme-text-light text-sm">{testimonial.position}</p>
              <p className="text-theme-muted text-xs">{testimonial.company}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MentorshipImpact = () => {
  const testimonials = [
    {
      name: 'Dr. Sarah Chen',
      position: 'Associate Professor',
      company: 'Yale University',
      photo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100&h=100&fit=crop',
      quote: 'Dr. Richardson\'s mentorship was transformative. Her guidance helped me develop both as a researcher and educator, shaping my approach to interdisciplinary teaching.'
    },
    {
      name: 'Michael Rodriguez',
      position: 'Chief Learning Officer',
      company: 'Microsoft Education',
      photo: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?w=100&h=100&fit=crop',
      quote: 'The research methodologies I learned under Dr. Richardson\'s supervision became the foundation of my career in educational technology innovation.'
    },
    {
      name: 'Dr. Amara Okonkwo',
      position: 'Director of Academic Affairs',
      company: 'University of Cape Town',
      photo: 'https://images.pexels.com/photos/1310522/pexels-photo-1310522.jpeg?w=100&h=100&fit=crop',
      quote: 'Dr. Richardson taught me that true education goes beyond knowledge transfer—it\'s about inspiring lifelong curiosity and critical thinking.'
    },
    {
      name: 'James Thompson',
      position: 'Senior Educational Consultant',
      company: 'UNESCO',
      photo: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?w=100&h=100&fit=crop',
      quote: 'Her emphasis on culturally responsive teaching methods has influenced my work in developing educational frameworks for diverse global contexts.'
    }
  ];

  const students = [
    {
      name: 'Dr. Sarah Chen',
      position: 'Associate Professor at Yale',
      location: 'New Haven, USA',
      coordinates: { x: 25, y: 35 }
    },
    {
      name: 'Dr. Amara Okonkwo',
      position: 'Director at University of Cape Town',
      location: 'Cape Town, South Africa',
      coordinates: { x: 55, y: 75 }
    },
    {
      name: 'Prof. Li Wei',
      position: 'Dean at Beijing University',
      location: 'Beijing, China',
      coordinates: { x: 80, y: 30 }
    },
    {
      name: 'Dr. Elena Rossi',
      position: 'Research Director',
      location: 'Rome, Italy',
      coordinates: { x: 52, y: 40 }
    },
    {
      name: 'James Thompson',
      position: 'UNESCO Consultant',
      location: 'Paris, France',
      coordinates: { x: 48, y: 38 }
    },
    {
      name: 'Dr. Raj Patel',
      position: 'Professor at IIT Delhi',
      location: 'New Delhi, India',
      coordinates: { x: 75, y: 50 }
    },
    {
      name: 'Dr. Maria Santos',
      position: 'Director at USP',
      location: 'São Paulo, Brazil',
      coordinates: { x: 30, y: 70 }
    },
    {
      name: 'Prof. Ahmed Hassan',
      position: 'Cairo University',
      location: 'Cairo, Egypt',
      coordinates: { x: 58, y: 45 }
    }
  ];

  return (
    <section className="py-24 bg-theme-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-theme-text mb-6">
            Mentorship & Alumni Impact
          </h2>
          <p className="text-xl text-theme-text-light max-w-3xl mx-auto">
            Over three decades, I've had the privilege of mentoring brilliant minds 
            who now lead educational innovation across the globe.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Testimonials */}
          <div>
            <h3 className="text-2xl font-bold text-theme-text mb-8">Stories from Mentees</h3>
            <div className="space-y-6">
              {testimonials.map((testimonial, index) => (
                <TestimonialCard key={index} testimonial={testimonial} index={index} />
              ))}
            </div>
          </div>

          {/* World Map */}
          <div className="sticky top-8">
            <WorldMap students={students} />
            
            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-theme-bg-start rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-theme-primary mb-2">2,500+</div>
                <p className="text-theme-text-light">Students Mentored</p>
              </div>
              <div className="bg-theme-bg-start rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-theme-primary mb-2">45+</div>
                <p className="text-theme-text-light">Countries Reached</p>
              </div>
              <div className="bg-theme-bg-start rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-theme-primary mb-2">350+</div>
                <p className="text-theme-text-light">PhD Graduates</p>
              </div>
              <div className="bg-theme-bg-start rounded-xl p-6 text-center">
                <div className="text-3xl font-bold text-theme-primary mb-2">150+</div>
                <p className="text-theme-text-light">Faculty Positions</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <button className="px-8 py-4 bg-gradient-to-r from-theme-primary to-theme-secondary text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
            Connect with Alumni Network
          </button>
        </div>
      </div>
    </section>
  );
};

export default MentorshipImpact;