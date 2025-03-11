
import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDarkMode } from '../hooks/useDarkMode';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useDarkMode();
  
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="p-2 rounded-full bg-cat-gray dark:bg-gray-700 text-cat-dark dark:text-white 
                hover:bg-opacity-80 transition duration-300 fixed top-4 right-4 z-50
                flex items-center gap-2"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <>
          <Moon size={18} className="text-cat-dark" />
          <span className="text-sm font-medium">🌙 Dark Mode</span>
        </>
      ) : (
        <>
          <Sun size={18} className="text-white" />
          <span className="text-sm font-medium">🌞 Light Mode</span>
        </>
      )}
    </motion.button>
  );
};

export default ThemeToggle;
