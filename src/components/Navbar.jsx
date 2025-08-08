import React, { useState, useEffect } from 'react';
import { Menu, X, Home, User, Clock, Award, BookOpen, Users, Mail, Download, ChevronDown } from 'lucide-react';

const Navbar = ({ currentTheme, onThemeChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { id: 'hero', label: 'Home', icon: Home },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'timeline', label: 'Journey', icon: Clock },
    { id: 'pedagogy', label: 'Teaching', icon: BookOpen },
    { id: 'awards', label: 'Awards', icon: Award },
    { id: 'mentorship', label: 'Impact', icon: Users },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  const themes = [
    { id: 'blue', name: 'Classic Educator', color: 'bg-blue-600' },
    { id: 'green', name: 'Eco Vision', color: 'bg-green-600' },
    { id: 'purple', name: 'Research Authority', color: 'bg-purple-600' },
    { id: 'red', name: 'Passionate Mentor', color: 'bg-red-600' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.id);
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-theme-surface/95 backdrop-blur-lg shadow-2xl border-b border-theme-border' 
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3 animate-fade-in">
              <div className="w-12 h-12 bg-gradient-to-r from-theme-primary to-theme-secondary rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300">
                <BookOpen size={24} className="text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-serif font-bold text-theme-text">EduVerse</h1>
                <p className="text-xs text-theme-muted">Knowledge Architect</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 group animate-fade-in ${
                      activeSection === item.id
                        ? 'bg-theme-primary text-white shadow-lg scale-105'
                        : 'text-theme-text hover:bg-theme-bg-start hover:text-theme-primary hover:scale-105'
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Icon size={16} className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Theme Switcher & Mobile Menu */}
            <div className="flex items-center space-x-4">
              {/* Theme Switcher */}
              <div className="relative group">
                <button className="flex items-center space-x-2 px-3 py-2 bg-theme-bg-start rounded-lg hover:bg-theme-bg-end transition-all duration-300 hover:scale-105">
                  <div className={`w-4 h-4 rounded-full ${themes.find(t => t.id === currentTheme)?.color} animate-pulse`}></div>
                  <ChevronDown size={16} className="text-theme-muted group-hover:rotate-180 transition-transform duration-300" />
                </button>
                
                <div className="absolute right-0 top-full mt-2 bg-theme-surface rounded-xl shadow-2xl border border-theme-border p-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 min-w-48 transform scale-95 group-hover:scale-100">
                  {themes.map((theme, index) => (
                    <button
                      key={theme.id}
                      onClick={() => onThemeChange(theme.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-all duration-300 hover:scale-105 ${
                        currentTheme === theme.id
                          ? 'bg-theme-primary text-white shadow-lg'
                          : 'hover:bg-theme-bg-start text-theme-text'
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className={`w-4 h-4 rounded-full ${theme.color}`}></div>
                      <span className="text-sm font-medium">{theme.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-lg bg-theme-bg-start hover:bg-theme-bg-end transition-all duration-300 hover:scale-110"
              >
                <div className="relative w-6 h-6">
                  <Menu 
                    size={24} 
                    className={`absolute inset-0 text-theme-text transition-all duration-300 ${
                      isOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'
                    }`} 
                  />
                  <X 
                    size={24} 
                    className={`absolute inset-0 text-theme-text transition-all duration-300 ${
                      isOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'
                    }`} 
                  />
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden transition-all duration-500 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <div className="bg-theme-surface/95 backdrop-blur-lg border-t border-theme-border">
            <div className="max-w-7xl mx-auto px-6 py-4">
              <div className="space-y-2">
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300 hover:scale-105 animate-fade-in ${
                        activeSection === item.id
                          ? 'bg-theme-primary text-white shadow-lg'
                          : 'text-theme-text hover:bg-theme-bg-start'
                      }`}
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <Icon size={20} className="transition-transform duration-300 hover:scale-110" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div className="h-20"></div>
    </>
  );
};

export default Navbar;