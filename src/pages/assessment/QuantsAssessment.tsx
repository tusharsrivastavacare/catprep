
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import RatingSelector from "../../components/RatingSelector";
import ActionButton from "../../components/ActionButton";
import ProgressBar from "../../components/ProgressBar";
import { saveToLocalStorage, getFromLocalStorage, LS_KEYS } from "../../utils/localStorageUtils";

const QuantsAssessment: React.FC = () => {
  const navigate = useNavigate();
  const [arithmeticRating, setArithmeticRating] = useState<number>(
    getFromLocalStorage(LS_KEYS.QUANT_ARITHMETIC_RATING, 0)
  );
  const [algebraRating, setAlgebraRating] = useState<number>(
    getFromLocalStorage(LS_KEYS.QUANT_ALGEBRA_RATING, 0)
  );
  const [geometryRating, setGeometryRating] = useState<number>(
    getFromLocalStorage(LS_KEYS.QUANT_GEOMETRY_RATING, 0)
  );
  const [modernMathsRating, setModernMathsRating] = useState<number>(
    getFromLocalStorage(LS_KEYS.QUANT_MODERN_MATHS_RATING, 0)
  );
  const [numberSystemRating, setNumberSystemRating] = useState<number>(
    getFromLocalStorage(LS_KEYS.QUANT_NUMBER_SYSTEM_RATING, 0)
  );

  const handleNext = () => {
    if (
      arithmeticRating > 0 &&
      algebraRating > 0 &&
      geometryRating > 0 &&
      modernMathsRating > 0 &&
      numberSystemRating > 0
    ) {
      saveToLocalStorage(LS_KEYS.QUANT_ARITHMETIC_RATING, arithmeticRating);
      saveToLocalStorage(LS_KEYS.QUANT_ALGEBRA_RATING, algebraRating);
      saveToLocalStorage(LS_KEYS.QUANT_GEOMETRY_RATING, geometryRating);
      saveToLocalStorage(LS_KEYS.QUANT_MODERN_MATHS_RATING, modernMathsRating);
      saveToLocalStorage(LS_KEYS.QUANT_NUMBER_SYSTEM_RATING, numberSystemRating);
      navigate("/assessment/exam-details");
    }
  };

  const ratingTiles = [
    {
      title: "Arithmetic",
      rating: arithmeticRating,
      setRating: setArithmeticRating,
    },
    {
      title: "Algebra",
      rating: algebraRating,
      setRating: setAlgebraRating,
    },
    {
      title: "Geometry",
      rating: geometryRating,
      setRating: setGeometryRating,
    },
    {
      title: "Modern Maths",
      rating: modernMathsRating,
      setRating: setModernMathsRating,
    },
    {
      title: "Number System",
      rating: numberSystemRating,
      setRating: setNumberSystemRating,
    },
  ];

  return (
    <div className="max-w-2xl mx-auto text-center">
      <ProgressBar currentStep={5} totalSteps={7} />
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="pill mb-4">Step 5 of 7</div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Quants</h1>
        <h2 className="text-xl md:text-2xl font-medium mb-6">Quantitative Aptitude</h2>
        
        <div className="glass rounded-xl p-6 mb-8">
          <p className="text-lg mb-4">
            Please rate your comfort level with the following topics:
          </p>
          
          {ratingTiles.map((item, index) => (
            <div key={index} className="pt-2 pb-6">
              <h3 className="text-xl font-medium mb-4">{item.title}</h3>
              <div className="text-sm text-cat-lighter mb-4">
                <div className="flex justify-between">
                  <span>Not comfortable</span>
                  <span>Very comfortable</span>
                </div>
              </div>
              <RatingSelector value={item.rating} onChange={item.setRating} />
            </div>
          ))}
        </div>
        
        <div className="mt-8">
          <ActionButton
            label="Next"
            onClick={handleNext}
            disabled={
              arithmeticRating === 0 ||
              algebraRating === 0 ||
              geometryRating === 0 ||
              modernMathsRating === 0 ||
              numberSystemRating === 0
            }
            showArrow
          />
        </div>
      </motion.div>
    </div>
  );
};

export default QuantsAssessment;
