
import { getAllRatings, getExamDetails } from './localStorageUtils';

// Fixed data for timetable generation
const TOPIC_DATA = {
  VA: {
    videoDuration: 5, // hours
    homeworkDuration: 10, // hours
    minDays: 5,
  },
  RC: {
    videoDuration: 8,
    homeworkDuration: 15,
    minDays: 7,
  },
  DI: {
    videoDuration: 5,
    homeworkDuration: 10,
    minDays: 5,
  },
  LR: {
    videoDuration: 8,
    homeworkDuration: 15,
    minDays: 7,
  },
  ARITHMETIC: {
    videoDuration: 10,
    homeworkDuration: 20,
    minDays: 10,
  },
};

// Invert ratings (1 = needs more time, 10 = needs less time)
const invertRating = (rating: number): number => {
  return 11 - rating; // 1 becomes 10, 10 becomes 1
};

// Calculate days needed based on comfort level
const calculateDaysNeeded = (topic: keyof typeof TOPIC_DATA, comfortRating: number): number => {
  const inverted = invertRating(comfortRating);
  const minDays = TOPIC_DATA[topic].minDays;
  
  // Rating 1 (inverted 10) gets 2.5x minimum days
  // Rating 10 (inverted 1) gets exactly minimum days
  const factor = 1 + (inverted - 1) * 0.17; // Ranges from 1.0 to 2.5
  
  return Math.ceil(minDays * factor);
};

// Calculate total video and homework hours per topic
const calculateHoursPerTopic = (topic: keyof typeof TOPIC_DATA, days: number) => {
  return {
    videoDuration: TOPIC_DATA[topic].videoDuration,
    homeworkDuration: TOPIC_DATA[topic].homeworkDuration,
    daysAllocated: days,
    hoursPerDay: Math.round((TOPIC_DATA[topic].videoDuration + TOPIC_DATA[topic].homeworkDuration) / days * 10) / 10,
  };
};

// Generate timetable based on user ratings and exam details
export const generateTimetable = () => {
  const ratings = getAllRatings();
  const examDetails = getExamDetails();
  
  // Calculate days needed for each topic
  const vaDays = calculateDaysNeeded('VA', ratings.va);
  const rcDays = calculateDaysNeeded('RC', ratings.rc);
  const diDays = calculateDaysNeeded('DI', ratings.di);
  const lrDays = calculateDaysNeeded('LR', ratings.lr);
  const arithmeticDays = calculateDaysNeeded('ARITHMETIC', ratings.arithmetic);
  
  // Calculate total content days needed
  const totalContentDays = vaDays + rcDays + diDays + lrDays + arithmeticDays;
  
  // Calculate total available days
  const availableDays = examDetails.daysRemaining - examDetails.restDays;
  
  // Reserve days for mock tests and revision (approximately 30% of available time)
  const mockTestDays = Math.max(30, Math.floor(availableDays * 0.3));
  const contentDays = availableDays - mockTestDays;
  
  // If we need more days than available, scale down proportionally
  let scaleFactor = 1;
  if (totalContentDays > contentDays) {
    scaleFactor = contentDays / totalContentDays;
  }
  
  // Apply scale factor to all days
  const scaledVADays = Math.max(1, Math.floor(vaDays * scaleFactor));
  const scaledRCDays = Math.max(1, Math.floor(rcDays * scaleFactor));
  const scaledDIDays = Math.max(1, Math.floor(diDays * scaleFactor));
  const scaledLRDays = Math.max(1, Math.floor(lrDays * scaleFactor));
  const scaledArithmeticDays = Math.max(1, Math.floor(arithmeticDays * scaleFactor));
  
  // Generate the timetable breakdown
  return {
    totalDays: examDetails.daysRemaining,
    restDays: examDetails.restDays,
    availableDays,
    mockTestDays,
    contentDays,
    va: calculateHoursPerTopic('VA', scaledVADays),
    rc: calculateHoursPerTopic('RC', scaledRCDays),
    di: calculateHoursPerTopic('DI', scaledDIDays),
    lr: calculateHoursPerTopic('LR', scaledLRDays),
    arithmetic: calculateHoursPerTopic('ARITHMETIC', scaledArithmeticDays),
  };
};
