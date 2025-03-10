
import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface ActionButtonProps {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
  showArrow?: boolean;
  fullWidth?: boolean;
  className?: string;
}

const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  onClick,
  variant = "primary",
  size = "medium",
  showArrow = false,
  fullWidth = false,
  className = "",
}) => {
  const baseClasses = "rounded-full font-medium flex items-center justify-center transition-all duration-325 ease-out-expo";
  
  const variantClasses = {
    primary: "bg-cat-blue text-white hover:shadow-lg hover:brightness-105",
    secondary: "bg-cat-gray text-cat-dark hover:bg-opacity-80",
  };
  
  const sizeClasses = {
    small: "py-2 px-4 text-sm",
    medium: "py-3 px-6 text-base",
    large: "py-4 px-8 text-lg",
  };
  
  const widthClass = fullWidth ? "w-full" : "";

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      whileHover={{ scale: 1.02 }}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`}
      onClick={onClick}
    >
      <span>{label}</span>
      {showArrow && (
        <ArrowRight className="ml-2 h-4 w-4" />
      )}
    </motion.button>
  );
};

export default ActionButton;
