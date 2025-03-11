
import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

export function useDarkMode() {
  // Try to get the theme from localStorage or default to user's preference
  const getInitialTheme = (): Theme => {
    if (typeof window !== 'undefined' && window.localStorage) {
      const storedPrefs = window.localStorage.getItem('color-theme');
      if (typeof storedPrefs === 'string') {
        return storedPrefs as Theme;
      }

      const userMedia = window.matchMedia('(prefers-color-scheme: dark)');
      if (userMedia.matches) {
        return 'dark';
      }
    }

    return 'light'; // Default theme
  };

  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  // Toggle between light and dark mode
  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('color-theme', newTheme);
  };

  // Update the document class when the theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    
    // Remove the old class
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    // Add the new class
    root.classList.add(theme);
    
    // Update localStorage
    localStorage.setItem('color-theme', theme);
  }, [theme]);

  return { theme, toggleTheme };
}
