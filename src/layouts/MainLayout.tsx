
import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import ThemeToggle from "../components/ThemeToggle";
import FAQSection from "../components/FAQSection";
import NewsletterSignup from "../components/NewsletterSignup";

interface MainLayoutProps {
  children: React.ReactNode;
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 20,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1], // Custom ease-out-expo
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: {
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  const location = useLocation();
  const [displayLocation, setDisplayLocation] = useState(location);
  const [transitionStage, setTransitionStage] = useState("fadeIn");

  // Track page views for analytics
  useEffect(() => {
    // Send page view to Google Analytics if available
    if (window.gtag) {
      window.gtag('config', 'G-MEASUREMENT_ID', {
        page_path: location.pathname,
      });
    }
  }, [location]);

  useEffect(() => {
    if (location !== displayLocation) setTransitionStage("fadeOut");
  }, [location, displayLocation]);

  const handleAnimationEnd = () => {
    if (transitionStage === "fadeOut") {
      setTransitionStage("fadeIn");
      setDisplayLocation(location);
    }
  };

  // Exclude FAQ and Newsletter from certain routes
  const excludeFAQRoutes = ['/assessment/varc-va', '/assessment/varc-rc', '/assessment/dilr-di', 
                           '/assessment/dilr-lr', '/assessment/quants'];
  const showFAQAndNewsletter = !excludeFAQRoutes.includes(location.pathname);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background overflow-hidden">
      <ThemeToggle />
      
      <div className="w-full max-w-5xl px-6 py-8 mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial="initial"
            animate="animate"
            exit="exit"
            variants={pageVariants}
            className="w-full"
          >
            {children}
          </motion.div>
        </AnimatePresence>
        
        {/* Add FAQ and Newsletter components to most pages */}
        {showFAQAndNewsletter && (
          <>
            <FAQSection />
            <NewsletterSignup />
          </>
        )}
      </div>
    </div>
  );
};

export default MainLayout;
