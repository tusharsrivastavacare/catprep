
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ActionButton from "../../components/ActionButton";

const FreePreparation: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl mx-auto"
      >
        <div className="pill mb-4">Free Resources</div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Do you want to prepare for free?
        </h1>
        <p className="text-xl text-cat-lighter mb-10 max-w-lg mx-auto">
          Get a personalized study plan with free resources and guidance.
        </p>

        <div className="flex flex-col items-center justify-center space-y-4">
          <ActionButton
            label="Yes, Create My Plan"
            onClick={() => navigate("/assessment/varc-va")}
            size="large"
            showArrow
          />

          <div className="pt-6">
            <button
              onClick={() => navigate("/directory")}
              className="text-cat-blue font-medium hover:underline transition-all"
            >
              Skip this process if you have already done it
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FreePreparation;
