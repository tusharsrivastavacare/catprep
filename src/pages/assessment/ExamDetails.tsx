
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ActionButton from "../../components/ActionButton";
import ProgressBar from "../../components/ProgressBar";
import { saveToLocalStorage, getFromLocalStorage, LS_KEYS } from "../../utils/localStorageUtils";

const ExamDetails: React.FC = () => {
  const navigate = useNavigate();
  
  const [daysRemaining, setDaysRemaining] = useState<string>(
    getFromLocalStorage(LS_KEYS.DAYS_REMAINING, "").toString()
  );
  
  const [restDays, setRestDays] = useState<string>(
    getFromLocalStorage(LS_KEYS.REST_DAYS, "30").toString()
  );

  const isFormValid = () => {
    const days = parseInt(daysRemaining);
    const rest = parseInt(restDays);
    return !isNaN(days) && days > 0 && !isNaN(rest) && rest >= 0 && rest < days;
  };

  const handleNext = () => {
    if (isFormValid()) {
      saveToLocalStorage(LS_KEYS.DAYS_REMAINING, parseInt(daysRemaining));
      saveToLocalStorage(LS_KEYS.REST_DAYS, parseInt(restDays));
      navigate("/assessment/timetable");
    }
  };

  const getLastSundayOfNovember = () => {
    const currentYear = new Date().getFullYear();
    let lastDay = new Date(currentYear, 10, 30); // November 30
    
    // Find the last Sunday of November
    while (lastDay.getDay() !== 0) {
      lastDay.setDate(lastDay.getDate() - 1);
    }
    
    return lastDay.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const calculateDaysRemaining = () => {
    const currentYear = new Date().getFullYear();
    let lastDay = new Date(currentYear, 10, 30); // November 30
    
    // Find the last Sunday of November
    while (lastDay.getDay() !== 0) {
      lastDay.setDate(lastDay.getDate() - 1);
    }
    
    const today = new Date();
    const timeDiff = lastDay.getTime() - today.getTime();
    const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));
    
    return daysDiff > 0 ? daysDiff : 365 + daysDiff; // If past this year's exam, calculate for next year
  };

  return (
    <div className="max-w-2xl mx-auto text-center">
      <ProgressBar currentStep={6} totalSteps={7} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="pill mb-4">Step 6 of 7</div>
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Exam Details</h1>
        
        <div className="glass rounded-xl p-6 mb-8">
          <div className="mb-8">
            <label className="block text-lg font-medium mb-2 text-left">
              How many days are remaining from today for your CAT exam?
            </label>
            <input
              type="number"
              value={daysRemaining}
              onChange={(e) => setDaysRemaining(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-200 focus:border-cat-blue focus:ring-2 focus:ring-cat-blue focus:ring-opacity-20 outline-none transition-all"
              placeholder="Enter number of days"
              min="1"
            />
            <div className="text-left mt-2 text-sm text-cat-lighter">
              <p>
                Hint: CAT is on the last Sunday of November ({getLastSundayOfNovember()}).
                Calculated days remaining: {calculateDaysRemaining()}
              </p>
            </div>
          </div>
          
          <div>
            <label className="block text-lg font-medium mb-2 text-left">
              In these days, how many rest days do you want?
            </label>
            <input
              type="number"
              value={restDays}
              onChange={(e) => setRestDays(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-200 focus:border-cat-blue focus:ring-2 focus:ring-cat-blue focus:ring-opacity-20 outline-none transition-all"
              placeholder="Enter number of rest days"
              min="0"
            />
            <div className="text-left mt-2 text-sm text-cat-lighter">
              <p>Recommended: 30 days</p>
            </div>
          </div>
        </div>
        
        <div className="mt-8">
          <ActionButton
            label="Generate Timetable"
            onClick={handleNext}
            disabled={!isFormValid()}
            showArrow
          />
        </div>
      </motion.div>
    </div>
  );
};

export default ExamDetails;
