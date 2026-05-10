import React, { createContext, useContext, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  useEffect(() => {
    // Apply global theme styles
    const root = document.documentElement;
    root.style.setProperty('--orange', '#f97316');
    root.style.setProperty('--yellow', '#fbbf24');
    root.style.setProperty('--bg', '#030303');
    root.style.setProperty('--glass', 'rgba(255, 255, 255, 0.03)');
    
    // Add global background effects
    const existingGrid = document.querySelector('.global-grid');
    const existingGrain = document.querySelector('.global-grain');
    const existingGlow = document.querySelector('.global-glow');
    
    if (!existingGrid) {
      const grid = document.createElement('div');
      grid.className = 'global-grid';
      grid.innerHTML = '';
      document.body.appendChild(grid);
    }
    
    if (!existingGlow) {
      const glow = document.createElement('div');
      glow.className = 'global-glow';
      glow.innerHTML = '';
      document.body.appendChild(glow);
    }
    
    if (!existingGrain) {
      const grain = document.createElement('div');
      grain.className = 'global-grain';
      grain.innerHTML = '';
      document.body.appendChild(grain);
    }
  }, []);

  const theme = {
    colors: {
      orange: '#f97316',
      yellow: '#fbbf24',
      bg: '#030303',
      glass: 'rgba(255, 255, 255, 0.03)'
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
