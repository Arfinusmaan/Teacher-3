import React, { useState } from 'react';
import { ZoomIn, Calendar, MapPin, Users, X } from 'lucide-react';

const ImageModal = ({ image, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="relative max-w-4xl w-full">
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
        >
          <X size={32} />
        </button>
        
        <div className="bg-white rounded-2xl overflow-hidden">
          <img
            src={image.url}
            alt={image.title}
            className="w-full h-96 object-cover"
          />
          <div className="p-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">{image.title}</h3>
            <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                {image.date}
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                {image.location}
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} />
                {image.attendees}
              </div>
            </div>
            <p className="text-gray-700">{image.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const GalleryImage = ({ image, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(image)}
    >
      <img
        src={image.url}
        alt={image.title}
        className={`w-full h-64 object-cover transition-transform duration-500 ${
          isHovered ? 'scale-110' : 'scale-100'
        }`}
      />
      
      <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${
        isHovered ? 'opacity-100' : 'opacity-0'
      }`}>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <h3 className="text-lg font-bold mb-2">{image.title}</h3>
          <p className="text-sm opacity-90">{image.location} • {image.date}</p>
        </div>
        
        <div className="absolute top-4 right-4">
          <ZoomIn size={24} className="text-white" />
        </div>
      </div>
      
      <div className="absolute top-4 left-4">
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          image.category === 'Guest Lectures' ? 'bg-blue-500 text-white' :
          image.category === 'Panel Talks' ? 'bg-green-500 text-white' :
          'bg-purple-500 text-white'
        }`}>
          {image.category}
        </span>
      </div>
    </div>
  );
};

const WorkshopGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = [
    'all',
    'Guest Lectures',
    'Panel Talks',
    'International Conferences'
  ];

  const images = [
    {
      id: 1,
      url: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg',
      title: 'Future of Digital Learning',
      category: 'Guest Lectures',
      date: 'March 2024',
      location: 'Stanford University',
      attendees: '350+ educators',
      description: 'Keynote presentation on the integration of AI and machine learning in educational environments.'
    },
    {
      id: 2,
      url: 'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg',
      title: 'Global Education Summit',
      category: 'International Conferences',
      date: 'February 2024',
      location: 'London, UK',
      attendees: '1200+ delegates',
      description: 'Panel discussion on sustainable educational practices for developing countries.'
    },
    {
      id: 3,
      url: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg',
      title: 'Interdisciplinary Teaching Methods',
      category: 'Panel Talks',
      date: 'January 2024',
      location: 'MIT',
      attendees: '200+ faculty',
      description: 'Interactive workshop on breaking down academic silos and fostering cross-disciplinary collaboration.'
    },
    {
      id: 4,
      url: 'https://images.pexels.com/photos/1181775/pexels-photo-1181775.jpeg',
      title: 'EdTech Innovation Conference',
      category: 'International Conferences',
      date: 'December 2023',
      location: 'Singapore',
      attendees: '800+ innovators',
      description: 'Presentation on emerging technologies reshaping the educational landscape.'
    },
    {
      id: 5,
      url: 'https://images.pexels.com/photos/1181319/pexels-photo-1181319.jpeg',
      title: 'Mentorship in Higher Education',
      category: 'Guest Lectures',
      date: 'November 2023',
      location: 'Oxford University',
      attendees: '150+ mentors',
      description: 'Workshop on effective mentoring strategies for graduate students and junior faculty.'
    },
    {
      id: 6,
      url: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg',
      title: 'Cognitive Science in Education',
      category: 'Panel Talks',
      date: 'October 2023',
      location: 'UCLA',
      attendees: '300+ researchers',
      description: 'Panel discussion on applying cognitive science principles to improve learning outcomes.'
    }
  ];

  const filteredImages = selectedCategory === 'all' 
    ? images 
    : images.filter(image => image.category === selectedCategory);

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-theme-bg-start to-theme-bg-end">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-theme-text mb-6">
            Speaking Engagements
          </h2>
          <p className="text-xl text-theme-text-light max-w-3xl mx-auto">
            Sharing knowledge and insights at prestigious institutions and 
            international conferences worldwide.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-theme-primary text-white shadow-lg scale-105'
                  : 'bg-theme-surface text-theme-text hover:bg-theme-bg-end border border-theme-border'
              }`}
            >
              {category === 'all' ? 'All Categories' : category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map(image => (
            <GalleryImage
              key={image.id}
              image={image}
              onClick={handleImageClick}
            />
          ))}
        </div>

        {/* Modal */}
        <ImageModal
          image={selectedImage}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />

        <div className="text-center mt-16">
          <p className="text-theme-text-light mb-6">
            Total Speaking Engagements: <span className="font-bold text-theme-primary">120+</span> •
            Countries Visited: <span className="font-bold text-theme-primary">25+</span> •
            Attendees Reached: <span className="font-bold text-theme-primary">50,000+</span>
          </p>
          
          <button className="px-8 py-4 bg-gradient-to-r from-theme-primary to-theme-secondary text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
            Book a Speaking Engagement
          </button>
        </div>
      </div>
    </section>
  );
};

export default WorkshopGallery;