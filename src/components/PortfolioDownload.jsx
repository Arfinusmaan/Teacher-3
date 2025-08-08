import React, { useState } from 'react';
import { Download, FileText, Eye, ExternalLink } from 'lucide-react';

const PortfolioDownload = () => {
  const [isPreviewHovered, setIsPreviewHovered] = useState(false);

  return (
    <section className="py-24 bg-theme-surface">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif font-bold text-theme-text mb-6">
            Complete Portfolio
          </h2>
          <p className="text-xl text-theme-text-light max-w-3xl mx-auto">
            Download my comprehensive academic portfolio with detailed CV, 
            research publications, and teaching philosophy.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* PDF Preview */}
          <div className="relative">
            <div 
              className="relative group cursor-pointer"
              onMouseEnter={() => setIsPreviewHovered(true)}
              onMouseLeave={() => setIsPreviewHovered(false)}
            >
              <div className={`bg-gradient-to-br from-theme-bg-start to-theme-bg-end rounded-2xl p-8 shadow-2xl border border-theme-border transition-all duration-500 ${
                isPreviewHovered ? 'transform scale-105 rotate-1' : ''
              }`}>
                {/* PDF Preview Mockup */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div className="bg-theme-primary h-12 flex items-center px-4">
                    <div className="flex items-center gap-2">
                      <FileText size={20} className="text-white" />
                      <span className="text-white font-semibold">Dr. Elena Richardson - Portfolio.pdf</span>
                    </div>
                  </div>
                  
                  <div className="p-6 h-96 overflow-hidden">
                    <div className="space-y-4 text-gray-600">
                      <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-3"></div>
                        <h3 className="text-lg font-bold">Dr. Elena Richardson</h3>
                        <p className="text-sm">Professor of Educational Sciences</p>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                        <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                        <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                      </div>
                      
                      <div className="mt-6">
                        <div className="h-3 bg-theme-primary/20 rounded w-1/3 mb-2"></div>
                        <div className="space-y-1">
                          <div className="h-2 bg-gray-200 rounded w-full"></div>
                          <div className="h-2 bg-gray-200 rounded w-4/5"></div>
                          <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                        </div>
                      </div>
                      
                      <div className="mt-6">
                        <div className="h-3 bg-theme-primary/20 rounded w-2/5 mb-2"></div>
                        <div className="space-y-1">
                          <div className="h-2 bg-gray-200 rounded w-full"></div>
                          <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {isPreviewHovered && (
                  <div className="absolute inset-0 bg-theme-primary/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <div className="bg-white rounded-full p-4 shadow-lg">
                      <Eye size={32} className="text-theme-primary" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Download Section */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-bold text-theme-text mb-4">
                Academic Portfolio Package
              </h3>
              <p className="text-theme-text-light mb-6">
                A comprehensive 45-page document featuring my complete academic journey, 
                research contributions, and educational philosophy.
              </p>
            </div>

            {/* Package Contents */}
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-theme-text">What's Included:</h4>
              <div className="grid gap-3">
                {[
                  'Complete Academic CV',
                  'Research Publication List',
                  'Teaching Philosophy & Methods',
                  'Awards & Recognition',
                  'Speaking Engagement History',
                  'Student Testimonials',
                  'Research Impact Metrics',
                  'Professional References'
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-theme-primary rounded-full"></div>
                    <span className="text-theme-text-light">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Download Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-theme-primary to-theme-secondary text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                <Download size={20} />
                Download Portfolio
              </button>
              
              <button className="flex-1 flex items-center justify-center gap-3 px-8 py-4 border-2 border-theme-primary text-theme-primary rounded-lg font-semibold hover:bg-theme-primary hover:text-white transform hover:scale-105 transition-all duration-300">
                <ExternalLink size={20} />
                View Online
              </button>
            </div>

            {/* File Info */}
            <div className="bg-theme-bg-start rounded-lg p-4 border border-theme-border">
              <div className="flex justify-between items-center text-sm text-theme-muted">
                <span>File Size: 2.8 MB</span>
                <span>Format: PDF</span>
                <span>Pages: 45</span>
                <span>Updated: March 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PortfolioDownload;