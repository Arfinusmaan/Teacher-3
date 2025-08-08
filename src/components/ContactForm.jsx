import React, { useState } from 'react';
import { Send, CheckCircle, Mail, Calendar, Users } from 'lucide-react';

const InputField = ({ label, type = 'text', value, onChange, required = false, options = null }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="relative">
      <label className="block text-sm font-semibold text-theme-text mb-2">
        {label} {required && <span className="text-theme-error">*</span>}
      </label>
      
      {type === 'select' ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-4 py-3 bg-theme-bg-start border border-theme-border rounded-lg focus:ring-2 focus:ring-theme-primary focus:border-transparent transition-all duration-300"
          required={required}
        >
          <option value="">Select an option</option>
          {options?.map((option, index) => (
            <option key={index} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-4 py-3 bg-theme-bg-start border rounded-lg transition-all duration-300 resize-none ${
            isFocused 
              ? 'border-theme-primary ring-2 ring-theme-primary/20' 
              : 'border-theme-border hover:border-theme-primary/50'
          }`}
          rows={4}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full px-4 py-3 bg-theme-bg-start border rounded-lg transition-all duration-300 ${
            isFocused 
              ? 'border-theme-primary ring-2 ring-theme-primary/20' 
              : 'border-theme-border hover:border-theme-primary/50'
          }`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
        />
      )}
      
      {isFocused && (
        <div className="absolute -top-1 left-4 w-8 h-1 bg-theme-primary rounded-full animate-pulse"></div>
      )}
    </div>
  );
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    institution: '',
    topic: '',
    audienceType: '',
    message: '',
    preferredDate: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const topics = [
    'Digital Transformation in Education',
    'AI in Personalized Learning',
    'Interdisciplinary Teaching Methods',
    'Educational Leadership',
    'Research Collaboration',
    'Mentorship Program',
    'Speaking Engagement',
    'Other'
  ];

  const audienceTypes = [
    'K-12 Educators',
    'University Faculty',
    'Graduate Students',
    'Educational Administrators',
    'Researchers',
    'Industry Professionals',
    'Mixed Audience'
  ];

  const handleChange = (field) => (value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after success animation
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        institution: '',
        topic: '',
        audienceType: '',
        message: '',
        preferredDate: ''
      });
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <section className="py-24 bg-gradient-to-b from-theme-bg-start to-theme-bg-end">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-theme-surface rounded-3xl p-12 shadow-2xl border border-theme-border text-center">
            <div className="w-24 h-24 bg-theme-success rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <CheckCircle size={48} className="text-white" />
            </div>
            <h2 className="text-3xl font-bold text-theme-text mb-4">
              Thank You for Reaching Out!
            </h2>
            <p className="text-xl text-theme-text-light mb-6">
              I've received your message and will respond within 24-48 hours.
            </p>
            <p className="text-theme-muted">
              Looking forward to our potential collaboration!
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-gradient-to-b from-theme-bg-start to-theme-bg-end">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-theme-text mb-6">
            Let's Collaborate
          </h2>
          <p className="text-xl text-theme-text-light max-w-3xl mx-auto">
            Ready to explore new educational frontiers together? I'm always open to 
            meaningful conversations about teaching, research, and innovation.
          </p>
        </div>

        <div className="bg-theme-surface rounded-3xl p-8 shadow-2xl border border-theme-border">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <InputField
                label="Full Name"
                value={formData.name}
                onChange={handleChange('name')}
                required
              />
              <InputField
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={handleChange('email')}
                required
              />
            </div>

            <InputField
              label="Institution/Organization"
              value={formData.institution}
              onChange={handleChange('institution')}
              required
            />

            <div className="grid md:grid-cols-2 gap-6">
              <InputField
                label="Topic of Interest"
                type="select"
                value={formData.topic}
                onChange={handleChange('topic')}
                options={topics}
                required
              />
              <InputField
                label="Target Audience"
                type="select"
                value={formData.audienceType}
                onChange={handleChange('audienceType')}
                options={audienceTypes}
                required
              />
            </div>

            <InputField
              label="Preferred Date (if applicable)"
              type="date"
              value={formData.preferredDate}
              onChange={handleChange('preferredDate')}
            />

            <InputField
              label="Message"
              type="textarea"
              value={formData.message}
              onChange={handleChange('message')}
              required
            />

            <div className="flex justify-center pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`px-12 py-4 bg-gradient-to-r from-theme-primary to-theme-secondary text-white rounded-lg font-semibold shadow-lg transition-all duration-300 flex items-center gap-3 ${
                  isSubmitting 
                    ? 'opacity-75 cursor-not-allowed' 
                    : 'hover:shadow-xl transform hover:scale-105'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending Message...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Send Message
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Contact Information */}
        <div className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="text-center">
            <div className="w-16 h-16 bg-theme-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail size={24} className="text-white" />
            </div>
            <h3 className="font-bold text-theme-text mb-2">Email</h3>
            <p className="text-theme-text-light">elena.richardson@harvard.edu</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-theme-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar size={24} className="text-white" />
            </div>
            <h3 className="font-bold text-theme-text mb-2">Office Hours</h3>
            <p className="text-theme-text-light">Mon-Fri, 9AM-5PM EST</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <Users size={24} className="text-white" />
            </div>
            <h3 className="font-bold text-theme-text mb-2">Response Time</h3>
            <p className="text-theme-text-light">Within 24-48 hours</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;