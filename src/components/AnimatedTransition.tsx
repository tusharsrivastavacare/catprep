
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

interface AnimatedTransitionProps {
  children: React.ReactNode;
  isVisible: boolean;
  delay?: number;
}

const AnimatedTransition: React.FC<AnimatedTransitionProps> = ({
  children,
  isVisible,
  delay = 0,
}) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            transition: {
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
              delay: delay,
            }
          }}
          exit={{ 
            opacity: 0, 
            y: -20,
            transition: {
              duration: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }
          }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnimatedTransition;
