import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import HeroSection from './components/HeroSection.jsx';
import ProfileSnapshot from './components/ProfileSnapshot.jsx';
import TeachingTimeline from './components/TeachingTimeline.jsx';
import PedagogyApproach from './components/PedagogyApproach.jsx';
import AwardsRecognition from './components/AwardsRecognition.jsx';
import PublishedPapers from './components/PublishedPapers.jsx';
import WorkshopGallery from './components/WorkshopGallery.jsx';
import MentorshipImpact from './components/MentorshipImpact.jsx';
import ContactForm from './components/ContactForm.jsx';
import PortfolioDownload from './components/PortfolioDownload.jsx';
import ThemeProvider from './components/ThemeProvider.jsx';

function App() {
  const [currentTheme, setCurrentTheme] = useState('blue');

  useEffect(() => {
    const savedTheme = localStorage.getItem('eduverse-theme') || 'blue';
    setCurrentTheme(savedTheme);
  }, []);

  const handleThemeChange = (theme) => {
    setCurrentTheme(theme);
    localStorage.setItem('eduverse-theme', theme);
  };

  return (
    <ThemeProvider theme={currentTheme}>
      <div className="min-h-screen bg-gradient-to-br from-theme-bg-start to-theme-bg-end">
        <Navbar currentTheme={currentTheme} onThemeChange={handleThemeChange} />
        
        <main>
          <section id="hero">
            <HeroSection />
          </section>
          
          <section id="profile">
            <ProfileSnapshot />
          </section>
          
          <section id="timeline">
            <TeachingTimeline />
          </section>
          
          <section id="pedagogy">
            <PedagogyApproach />
          </section>
          
          <section id="awards">
            <AwardsRecognition />
          </section>
          
          <section id="papers">
            <PublishedPapers />
          </section>
          
          <section id="workshops">
            <WorkshopGallery />
          </section>
          
          <section id="mentorship">
            <MentorshipImpact />
          </section>
          
          <section id="contact">
            <ContactForm />
          </section>
          
          <section id="portfolio">
            <PortfolioDownload />
          </section>
        </main>
        
        <Footer currentTheme={currentTheme} onThemeChange={handleThemeChange} />
      </div>
    </ThemeProvider>
  );
}

export default App;