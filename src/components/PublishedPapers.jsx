import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FileText, ExternalLink, Presentation as Citation } from 'lucide-react';

const PaperItem = ({ paper, isExpanded, onToggle }) => {
  return (
    <div className="bg-theme-surface rounded-xl shadow-lg border border-theme-border hover:shadow-xl transition-all duration-300">
      <div 
        className="p-6 cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-theme-text mb-2 hover:text-theme-primary transition-colors">
              {paper.title}
            </h3>
            <p className="text-theme-text-light mb-2">
              <span className="font-semibold">{paper.journal}</span> • {paper.year}
            </p>
            <p className="text-theme-muted text-sm flex items-center gap-2">
              <Citation size={16} />
              {paper.citations} citations
            </p>
          </div>
          <div className="flex items-center gap-2">
            <img 
              src={paper.journalLogo} 
              alt={paper.journal}
              className="w-8 h-8 object-contain"
            />
            {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </div>
        </div>
      </div>
      
      {isExpanded && (
        <div className="px-6 pb-6 animate-fade-in">
          <div className="border-t border-theme-border pt-4">
            <p className="text-theme-text-light mb-4">{paper.abstract}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {paper.keywords.map((keyword, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-theme-bg-start text-theme-primary text-sm rounded-full border border-theme-border"
                >
                  {keyword}
                </span>
              ))}
            </div>
            
            <div className="flex gap-3">
              <a 
                href={paper.pdfUrl}
                className="flex items-center gap-2 px-4 py-2 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-dark transition-colors"
              >
                <FileText size={16} />
                Download PDF
              </a>
              <a 
                href={paper.journalUrl}
                className="flex items-center gap-2 px-4 py-2 border border-theme-border text-theme-text rounded-lg hover:bg-theme-bg-start transition-colors"
              >
                <ExternalLink size={16} />
                View in Journal
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const PublishedPapers = () => {
  const [expandedPaper, setExpandedPaper] = useState(null);
  const [selectedYear, setSelectedYear] = useState('all');

  const papers = [
    {
      id: 1,
      year: 2024,
      title: 'Artificial Intelligence in Personalized Learning: A Comprehensive Framework',
      journal: 'Journal of Educational Technology Research',
      journalLogo: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?w=50&h=50&fit=crop',
      citations: 127,
      abstract: 'This study presents a comprehensive framework for implementing AI-driven personalized learning systems in higher education environments...',
      keywords: ['Artificial Intelligence', 'Personalized Learning', 'Higher Education', 'EdTech'],
      pdfUrl: '#',
      journalUrl: '#'
    },
    {
      id: 2,
      year: 2023,
      title: 'Digital Transformation in Academic Institutions: Lessons from the Pandemic',
      journal: 'Educational Innovation Quarterly',
      journalLogo: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?w=50&h=50&fit=crop',
      citations: 203,
      abstract: 'An analysis of how academic institutions adapted to remote learning during the COVID-19 pandemic and the lasting impact on educational practices...',
      keywords: ['Digital Transformation', 'Remote Learning', 'COVID-19', 'Educational Change'],
      pdfUrl: '#',
      journalUrl: '#'
    },
    {
      id: 3,
      year: 2023,
      title: 'Cognitive Load Theory in Modern Classroom Design',
      journal: 'Cognitive Science in Education',
      journalLogo: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?w=50&h=50&fit=crop',
      citations: 156,
      abstract: 'Exploring the application of cognitive load theory principles in designing effective learning environments for the 21st century...',
      keywords: ['Cognitive Load', 'Classroom Design', 'Learning Environment', 'Educational Psychology'],
      pdfUrl: '#',
      journalUrl: '#'
    },
    {
      id: 4,
      year: 2022,
      title: 'Interdisciplinary Learning: Breaking Down Academic Silos',
      journal: 'International Education Review',
      journalLogo: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?w=50&h=50&fit=crop',
      citations: 89,
      abstract: 'A comprehensive study on the benefits and challenges of implementing interdisciplinary approaches in university curricula...',
      keywords: ['Interdisciplinary Learning', 'Curriculum Design', 'Academic Integration'],
      pdfUrl: '#',
      journalUrl: '#'
    },
    {
      id: 5,
      year: 2022,
      title: 'The Future of Academic Mentorship in Digital Age',
      journal: 'Mentorship in Higher Education',
      journalLogo: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?w=50&h=50&fit=crop',
      citations: 134,
      abstract: 'Examining how traditional mentorship models are evolving with digital technologies and virtual collaboration tools...',
      keywords: ['Academic Mentorship', 'Digital Age', 'Virtual Collaboration', 'Student Success'],
      pdfUrl: '#',
      journalUrl: '#'
    }
  ];

  const years = ['all', ...new Set(papers.map(paper => paper.year))].sort((a, b) => b - a);
  
  const filteredPapers = selectedYear === 'all' 
    ? papers 
    : papers.filter(paper => paper.year === selectedYear);

  return (
    <section className="py-24 bg-theme-surface">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-theme-text mb-6">
            Published Research
          </h2>
          <p className="text-xl text-theme-text-light max-w-3xl mx-auto mb-8">
            Peer-reviewed publications contributing to the advancement of educational 
            science and pedagogical innovation.
          </p>
          
          {/* Year Filter */}
          <div className="flex justify-center gap-2 mb-8">
            {years.map(year => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  selectedYear === year
                    ? 'bg-theme-primary text-white shadow-lg'
                    : 'bg-theme-bg-start text-theme-text hover:bg-theme-bg-end'
                }`}
              >
                {year === 'all' ? 'All Years' : year}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredPapers.map(paper => (
            <PaperItem
              key={paper.id}
              paper={paper}
              isExpanded={expandedPaper === paper.id}
              onToggle={() => setExpandedPaper(
                expandedPaper === paper.id ? null : paper.id
              )}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-theme-text-light mb-6">
            Total Publications: <span className="font-bold text-theme-primary">85+</span> •
            Total Citations: <span className="font-bold text-theme-primary">3,200+</span> •
            H-Index: <span className="font-bold text-theme-primary">32</span>
          </p>
          
          <div className="flex justify-center gap-4">
            <button className="px-6 py-3 bg-theme-primary text-white rounded-lg hover:bg-theme-primary-dark transition-all duration-300">
              View Complete Bibliography
            </button>
            <button className="px-6 py-3 border border-theme-border text-theme-text rounded-lg hover:bg-theme-bg-start transition-all duration-300">
              Google Scholar Profile
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublishedPapers;