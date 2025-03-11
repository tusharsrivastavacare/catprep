
import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import ActionButton from "../../components/ActionButton";

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl mx-auto"
      >
        <div className="pill mb-4">CAT Preparation</div>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Are you preparing for CAT?
        </h1>
        <p className="text-xl text-cat-lighter mb-10 max-w-lg mx-auto">
          Get a personalized study plan based on your strengths and schedule.
        </p>

        <div className="flex justify-center">
          <ActionButton
            label="Yes, Let's Begin"
            onClick={() => navigate("/free-preparation")}
            size="large"
            showArrow
          />
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;
