import React from 'react';
import { Mail, Phone, MapPin, BookOpen, Github, Linkedin, Twitter, Heart } from 'lucide-react';

const Footer = ({ currentTheme, onThemeChange }) => {
  const themes = [
    { id: 'blue', name: 'Calm, Classic Educator', color: 'bg-blue-600', hoverColor: 'hover:bg-blue-700' },
    { id: 'green', name: 'Eco-friendly Teaching Vision', color: 'bg-green-600', hoverColor: 'hover:bg-green-700' },
    { id: 'purple', name: 'Research Authority', color: 'bg-purple-600', hoverColor: 'hover:bg-purple-700' },
    { id: 'red', name: 'Passionate Mentor', color: 'bg-red-600', hoverColor: 'hover:bg-red-700' },
  ];

  const quickLinks = [
    { label: 'Academic Profile', href: '#profile' },
    { label: 'Research Papers', href: '#papers' },
    { label: 'Speaking Events', href: '#workshops' },
    { label: 'Mentorship Program', href: '#mentorship' },
  ];

  const contactInfo = [
    { icon: Mail, label: 'elena.richardson@harvard.edu', href: 'mailto:elena.richardson@harvard.edu' },
    { icon: Phone, label: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: MapPin, label: 'Harvard University, Cambridge', href: '#' },
  ];

  const socialLinks = [
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'Research Repository' },
  ];

  return (
    <footer className="bg-theme-surface shadow-2xl border-t-4 border-theme-primary">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Main Footer Content */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-theme-primary to-theme-secondary rounded-xl flex items-center justify-center shadow-lg">
                <BookOpen size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-theme-text">EduVerse</h3>
                <p className="text-sm text-theme-muted">Knowledge Architect</p>
              </div>
            </div>
            <p className="text-theme-text-light mb-6 leading-relaxed">
              Empowering minds through innovative education, research excellence, and transformative mentorship for over three decades.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 bg-theme-bg-start rounded-lg flex items-center justify-center text-theme-text hover:bg-theme-primary hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-12"
                    title={social.label}
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-theme-text mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-theme-text-light hover:text-theme-primary transition-all duration-300 hover:translate-x-2 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-theme-text mb-6">Contact Information</h4>
            <ul className="space-y-4">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <li key={index}>
                    <a
                      href={contact.href}
                      className="flex items-center space-x-3 text-theme-text-light hover:text-theme-primary transition-all duration-300 group"
                    >
                      <Icon size={18} className="group-hover:scale-110 transition-transform duration-300" />
                      <span>{contact.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Theme Switcher */}
          <div>
            <h4 className="text-lg font-bold text-theme-text mb-6">Choose Your Theme</h4>
            <p className="text-theme-text-light mb-4 text-sm">
              Select a color theme that resonates with your educational philosophy
            </p>
            <div className="grid grid-cols-2 gap-3">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => onThemeChange(theme.id)}
                  className={`p-3 rounded-lg border-2 transition-all duration-300 hover:scale-105 ${
                    currentTheme === theme.id
                      ? 'border-theme-primary bg-theme-primary/10 shadow-lg'
                      : 'border-theme-border hover:border-theme-primary/50'
                  }`}
                  title={theme.name}
                >
                  <div className={`w-8 h-8 ${theme.color} rounded-full mx-auto mb-2 shadow-md hover:shadow-lg transition-shadow duration-300`}></div>
                  <p className="text-xs text-theme-text-light text-center leading-tight">
                    {theme.name.split(' ')[0]}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Inspirational Quote */}
        <div className="text-center mb-12 py-8 border-y border-theme-border">
          <blockquote className="text-2xl font-serif text-theme-text mb-4 italic">
            "Education is the most powerful weapon which you can use to change the world."
          </blockquote>
          <cite className="text-theme-muted">- Nelson Mandela</cite>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-theme-border pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-theme-muted">
                &copy; 2025 EduVerse - Dr. Elena Richardson. All rights reserved.
              </p>
              <p className="text-sm text-theme-muted mt-1">
                Built with <Heart size={14} className="inline text-red-500 mx-1" /> for educators worldwide
              </p>
            </div>
            
            <div className="text-center md:text-right">
              <p className="text-xl font-serif text-theme-text mb-2">
                "Let's connect. I'm open to collaborations, talks, and mentorship."
              </p>
              <button className="px-6 py-2 bg-gradient-to-r from-theme-primary to-theme-secondary text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                Start a Conversation
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;