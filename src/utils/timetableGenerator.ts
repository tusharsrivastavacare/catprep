
import { getAllRatings, getExamDetails } from './localStorageUtils';

// Fixed data for timetable generation
const TOPIC_DATA = {
  VA: {
    title: "Verbal Ability",
    videoDuration: 5, // hours
    homeworkDuration: 10, // hours
    minDays: 5,
    topics: [
      "Vocab Intro",
      "Fill in the blanks",
      "Para jumbles",
      "Out of context, Odd one out",
      "Inferences and conclusion part 1",
      "Inferences and conclusion part 2"
    ]
  },
  RC: {
    title: "Reading Comprehension",
    videoDuration: 8,
    homeworkDuration: 15,
    minDays: 7,
    topics: [
      "Reading Strategies",
      "Inference Questions",
      "Main Idea Questions",
      "Tone and Author's Perspective"
    ]
  },
  DI: {
    title: "Data Interpretation",
    videoDuration: 5,
    homeworkDuration: 10,
    minDays: 5,
    topics: [
      "Tabular Form",
      "Line Graphs",
      "Bar Charts"
    ]
  },
  LR: {
    title: "Logical Reasoning",
    videoDuration: 8,
    homeworkDuration: 15,
    minDays: 7,
    topics: [
      "Arrangements",
      "Distributions",
      "Venn diagram and Misc. Part 1",
      "Venn diagram and Misc. Part 2",
      "Remaining of Venn diagrams"
    ]
  },
  ARITHMETIC: {
    title: "Arithmetic",
    videoDuration: 10,
    homeworkDuration: 20,
    minDays: 10,
    topics: [
      "Percentage, Profit & Loss",
      "Ratio Proportion, Partnership, variation",
      "SI-CI, Averages, Mixtures & Alligation"
    ]
  },
  ALGEBRA: {
    title: "Algebra",
    videoDuration: 8,
    homeworkDuration: 16,
    minDays: 8,
    topics: [
      "Polynomial, Algebraic Formulas, Linear & Quadratic",
      "Progressions and Logarithms"
    ]
  },
  GEOMETRY: {
    title: "Geometry",
    videoDuration: 7,
    homeworkDuration: 14,
    minDays: 7,
    topics: [
      "Triangles Part 1",
      "Triangles Part 2, Quadrilaterals"
    ]
  },
  MODERN_MATHS: {
    title: "Modern Maths",
    videoDuration: 10,
    homeworkDuration: 18,
    minDays: 9,
    topics: [
      "Permutation & Combination part 1",
      "Permutation & Combination part 2",
      "Probability",
      "Remaining of Probability and PnC",
      "Functions"
    ]
  },
  NUMBER_SYSTEM: {
    title: "Number System",
    videoDuration: 10,
    homeworkDuration: 12,
    minDays: 6,
    topics: [
      "HCF LCM",
      "Types of Numbers and Divisibility Rules",
      "Factorials",
      "Remainder and Factorial Part 1",
      "Remainder and Factorial Part 2",
      "Remainder and Factorial Part 3",
      "Remainder and Factorial Part 4"
    ]
  }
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
    topics: TOPIC_DATA[topic].topics,
    title: TOPIC_DATA[topic].title
  };
};

// Distribute topics across days
const distributeDailySchedule = (topicDetails: Record<string, any>, totalDays: number) => {
  const calendar: Array<{day: number, items: Array<{subject: string, topic: string, isVideo: boolean}>}> = [];
  
  // Initialize calendar for all days
  for (let i = 1; i <= totalDays; i++) {
    calendar.push({
      day: i,
      items: []
    });
  }
  
  let currentDay = 1;
  const allSubjects = ['va', 'rc', 'di', 'lr', 'arithmetic', 'algebra', 'geometry', 'modernMaths', 'numberSystem'];
  
  // First distribute video lessons
  for (const subject of allSubjects) {
    if (!topicDetails[subject]) continue;
    
    const { topics, daysAllocated } = topicDetails[subject];
    if (!topics || topics.length === 0) continue;
    
    // Spread topics evenly across allocated days
    const topicsPerDay = Math.max(1, Math.ceil(topics.length / daysAllocated));
    
    let topicIndex = 0;
    for (let day = 0; day < daysAllocated && topicIndex < topics.length; day++) {
      const dayOffset = (day % totalDays);
      const targetDay = 1 + dayOffset;
      
      // Add topics to this day
      for (let t = 0; t < topicsPerDay && topicIndex < topics.length; t++) {
        calendar[dayOffset].items.push({
          subject: topicDetails[subject].title,
          topic: topics[topicIndex],
          isVideo: true
        });
        topicIndex++;
      }
    }
  }
  
  // Then distribute homework practice
  for (const subject of allSubjects) {
    if (!topicDetails[subject]) continue;
    
    const { topics, daysAllocated } = topicDetails[subject];
    if (!topics || topics.length === 0) continue;
    
    // Spread topics evenly across allocated days
    const topicsPerDay = Math.max(1, Math.ceil(topics.length / daysAllocated));
    
    let topicIndex = 0;
    for (let day = 0; day < daysAllocated && topicIndex < topics.length; day++) {
      // Offset by 1 day so homework follows the video lesson
      const dayOffset = ((day + 1) % totalDays);
      
      // Add topics to this day
      for (let t = 0; t < topicsPerDay && topicIndex < topics.length; t++) {
        calendar[dayOffset].items.push({
          subject: topicDetails[subject].title,
          topic: topics[topicIndex],
          isVideo: false
        });
        topicIndex++;
      }
    }
  }
  
  return calendar;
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
  const algebraDays = calculateDaysNeeded('ALGEBRA', ratings.algebra);
  const geometryDays = calculateDaysNeeded('GEOMETRY', ratings.geometry);
  const modernMathsDays = calculateDaysNeeded('MODERN_MATHS', ratings.modernMaths);
  const numberSystemDays = calculateDaysNeeded('NUMBER_SYSTEM', ratings.numberSystem);
  
  // Calculate total content days needed
  const totalContentDays = vaDays + rcDays + diDays + lrDays + arithmeticDays + 
                          algebraDays + geometryDays + modernMathsDays + numberSystemDays;
  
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
  const scaledAlgebraDays = Math.max(1, Math.floor(algebraDays * scaleFactor));
  const scaledGeometryDays = Math.max(1, Math.floor(geometryDays * scaleFactor));
  const scaledModernMathsDays = Math.max(1, Math.floor(modernMathsDays * scaleFactor));
  const scaledNumberSystemDays = Math.max(1, Math.floor(numberSystemDays * scaleFactor));
  
  // Generate topic details
  const topicDetails = {
    va: calculateHoursPerTopic('VA', scaledVADays),
    rc: calculateHoursPerTopic('RC', scaledRCDays),
    di: calculateHoursPerTopic('DI', scaledDIDays),
    lr: calculateHoursPerTopic('LR', scaledLRDays),
    arithmetic: calculateHoursPerTopic('ARITHMETIC', scaledArithmeticDays),
    algebra: calculateHoursPerTopic('ALGEBRA', scaledAlgebraDays),
    geometry: calculateHoursPerTopic('GEOMETRY', scaledGeometryDays),
    modernMaths: calculateHoursPerTopic('MODERN_MATHS', scaledModernMathsDays),
    numberSystem: calculateHoursPerTopic('NUMBER_SYSTEM', scaledNumberSystemDays),
  };
  
  // Generate day-by-day calendar
  const calendar = distributeDailySchedule(topicDetails, contentDays);
  
  // Return the full timetable data
  return {
    totalDays: examDetails.daysRemaining,
    restDays: examDetails.restDays,
    availableDays,
    mockTestDays,
    contentDays,
    calendarSchedule: calendar,
    ...topicDetails
  };
};
