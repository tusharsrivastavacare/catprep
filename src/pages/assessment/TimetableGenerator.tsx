
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import ActionButton from "../../components/ActionButton";
import ProgressBar from "../../components/ProgressBar";
import Timetable from "../../components/Timetable";
import { generateTimetable } from "../../utils/timetableGenerator";

const TimetableGenerator: React.FC = () => {
  const navigate = useNavigate();
  const [timetableData, setTimetableData] = useState<any>(null);

  useEffect(() => {
    const data = generateTimetable();
    setTimetableData(data);
  }, []);

  return (
    <div className="max-w-3xl mx-auto text-center">
      <ProgressBar currentStep={7} totalSteps={7} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="pill mb-4">Step 7 of 7</div>
        <h1 className="text-3xl md:text-4xl font-bold mb-3">Your Personalized Timetable</h1>
        <p className="text-cat-lighter mb-8">
          Based on your comfort levels and available time
        </p>
        
        {timetableData ? (
          <div className="mb-8">
            <Timetable data={timetableData} />
          </div>
        ) : (
          <div className="glass rounded-xl p-6 mb-8 flex items-center justify-center h-64">
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-8 w-48 bg-cat-gray rounded-full mb-4"></div>
              <div className="h-4 w-32 bg-cat-gray rounded-full"></div>
            </div>
          </div>
        )}
        
        <div className="mt-8">
          <div className="text-sm text-cat-lighter mb-6">
            <p>
              <strong>Please note this timetable</strong>, as this data is saved locally on your device.
              You can save it as an image or proceed to the course content directory.
            </p>
          </div>
          
          <ActionButton
            label="Continue to Course Content"
            onClick={() => navigate("/directory")}
            showArrow
          />
        </div>
      </motion.div>
    </div>
  );
};

export default TimetableGenerator;
