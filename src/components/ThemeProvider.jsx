import React from 'react';

const ThemeProvider = ({ children, theme }) => {
  React.useEffect(() => {
    const themes = {
      blue: {
        '--theme-primary': '#3B82F6',
        '--theme-primary-dark': '#1D4ED8',
        '--theme-secondary': '#06B6D4',
        '--theme-accent': '#F59E0B',
        '--theme-success': '#10B981',
        '--theme-warning': '#F59E0B',
        '--theme-error': '#EF4444',
        '--theme-bg-start': '#F8FAFC',
        '--theme-bg-end': '#E2E8F0',
        '--theme-surface': '#FFFFFF',
        '--theme-text': '#1E293B',
        '--theme-text-light': '#475569',
        '--theme-muted': '#64748B',
        '--theme-border': '#E2E8F0'
      },
      green: {
        '--theme-primary': '#059669',
        '--theme-primary-dark': '#047857',
        '--theme-secondary': '#0D9488',
        '--theme-accent': '#F59E0B',
        '--theme-success': '#10B981',
        '--theme-warning': '#F59E0B',
        '--theme-error': '#EF4444',
        '--theme-bg-start': '#F0FDF4',
        '--theme-bg-end': '#DCFCE7',
        '--theme-surface': '#FFFFFF',
        '--theme-text': '#14532D',
        '--theme-text-light': '#15803D',
        '--theme-muted': '#16A34A',
        '--theme-border': '#BBF7D0'
      },
      purple: {
        '--theme-primary': '#7C3AED',
        '--theme-primary-dark': '#5B21B6',
        '--theme-secondary': '#8B5CF6',
        '--theme-accent': '#F59E0B',
        '--theme-success': '#10B981',
        '--theme-warning': '#F59E0B',
        '--theme-error': '#EF4444',
        '--theme-bg-start': '#FAF5FF',
        '--theme-bg-end': '#E9D5FF',
        '--theme-surface': '#FFFFFF',
        '--theme-text': '#3C1A78',
        '--theme-text-light': '#5B21B6',
        '--theme-muted': '#7C2D92',
        '--theme-border': '#DDD6FE'
      },
      red: {
        '--theme-primary': '#DC2626',
        '--theme-primary-dark': '#B91C1C',
        '--theme-secondary': '#EF4444',
        '--theme-accent': '#F59E0B',
        '--theme-success': '#10B981',
        '--theme-warning': '#F59E0B',
        '--theme-error': '#EF4444',
        '--theme-bg-start': '#FEF2F2',
        '--theme-bg-end': '#FECACA',
        '--theme-surface': '#FFFFFF',
        '--theme-text': '#7F1D1D',
        '--theme-text-light': '#991B1B',
        '--theme-muted': '#B91C1C',
        '--theme-border': '#FECACA'
      }
    };

    const currentTheme = themes[theme];
    if (currentTheme) {
      Object.entries(currentTheme).forEach(([property, value]) => {
        document.documentElement.style.setProperty(property, value);
      });
      
      // Add smooth transition for theme changes
      document.documentElement.style.transition = 'all 0.3s ease-in-out';
      
      // Remove transition after theme change is complete
      setTimeout(() => {
        document.documentElement.style.transition = '';
      }, 300);
    }
  }, [theme]);

  return <>{children}</>;
};

export default ThemeProvider;