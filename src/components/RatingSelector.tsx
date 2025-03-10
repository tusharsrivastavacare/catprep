
import React, { useState } from "react";
import { motion } from "framer-motion";

interface RatingSelectorProps {
  value: number;
  onChange: (value: number) => void;
  max?: number;
}

const RatingSelector: React.FC<RatingSelectorProps> = ({ 
  value, 
  onChange, 
  max = 10 
}) => {
  const ratings = Array.from({ length: max }, (_, i) => i + 1);

  return (
    <div className="flex flex-wrap gap-3 justify-center pt-4 pb-6">
      {ratings.map((rating) => (
        <motion.button
          key={rating}
          className={`h-12 w-12 rounded-full flex items-center justify-center text-lg font-medium transition-all duration-325 
            ${value === rating
              ? "bg-cat-blue text-white shadow-md"
              : "bg-cat-gray text-cat-dark hover:bg-opacity-80"
            }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onChange(rating)}
        >
          {rating}
        </motion.button>
      ))}
    </div>
  );
};

export default RatingSelector;
