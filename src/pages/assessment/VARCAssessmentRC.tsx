
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import RatingSelector from "../../components/RatingSelector";
import ActionButton from "../../components/ActionButton";
import ProgressBar from "../../components/ProgressBar";
import { saveToLocalStorage, getFromLocalStorage, LS_KEYS } from "../../utils/localStorageUtils";

const VARCAssessmentRC: React.FC = () => {
  const navigate = useNavigate();
  const [rating, setRating] = useState<number>(
    getFromLocalStorage(LS_KEYS.RC_RATING, 0)
  );

  const handleNext = () => {
    if (rating > 0) {
      saveToLocalStorage(LS_KEYS.RC_RATING, rating);
      navigate("/assessment/dilr-di");
    }
  };

  return (
    <div className="max-w-2xl mx-auto text-center">
      <ProgressBar currentStep={2} totalSteps={7} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="pill mb-4">Step 2 of 7</div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">VARC</h1>
        <h2 className="text-xl md:text-2xl font-medium mb-6">Reading Comprehension (RC)</h2>
        
        <div className="glass rounded-xl p-6 mb-8">
          <p className="text-lg mb-6">
            Please rate your comfort level with Reading Comprehension (1-10)
          </p>
          <div className="text-sm text-cat-lighter mb-4">
            <div className="flex justify-between">
              <span>Not comfortable</span>
              <span>Very comfortable</span>
            </div>
          </div>
          
          <RatingSelector value={rating} onChange={setRating} />
          
          <div className="text-sm text-cat-lighter mt-2">
            <p>
              This helps us customize your study plan according to your needs.
            </p>
          </div>
        </div>
        
        <div className="mt-8">
          <ActionButton
            label="Next"
            onClick={handleNext}
            disabled={rating === 0}
            showArrow
          />
        </div>
      </motion.div>
    </div>
  );
};

export default VARCAssessmentRC;
