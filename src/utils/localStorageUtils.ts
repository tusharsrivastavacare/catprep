// Constants for localStorage keys
export const LS_KEYS = {
  VA_RATING: 'cat_va_rating',
  RC_RATING: 'cat_rc_rating',
  DI_RATING: 'cat_di_rating',
  LR_RATING: 'cat_lr_rating',
  QUANT_ARITHMETIC_RATING: 'cat_quant_arithmetic_rating',
  QUANT_ALGEBRA_RATING: 'cat_quant_algebra_rating',
  QUANT_GEOMETRY_RATING: 'cat_quant_geometry_rating',
  QUANT_MODERN_MATHS_RATING: 'cat_quant_modern_maths_rating',
  QUANT_NUMBER_SYSTEM_RATING: 'cat_quant_number_system_rating',
  DAYS_REMAINING: 'cat_days_remaining',
  REST_DAYS: 'cat_rest_days',
};

// Save a value to localStorage
export const saveToLocalStorage = (key: string, value: any): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

// Get a value from localStorage
export const getFromLocalStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : defaultValue;
  } catch (error) {
    console.error('Error getting from localStorage:', error);
    return defaultValue;
  }
};

// Get all assessment ratings
export const getAllRatings = () => {
  return {
    va: getFromLocalStorage(LS_KEYS.VA_RATING, 0),
    rc: getFromLocalStorage(LS_KEYS.RC_RATING, 0),
    di: getFromLocalStorage(LS_KEYS.DI_RATING, 0),
    lr: getFromLocalStorage(LS_KEYS.LR_RATING, 0),
    arithmetic: getFromLocalStorage(LS_KEYS.QUANT_ARITHMETIC_RATING, 0),
    algebra: getFromLocalStorage(LS_KEYS.QUANT_ALGEBRA_RATING, 0),
    geometry: getFromLocalStorage(LS_KEYS.QUANT_GEOMETRY_RATING, 0),
    modernMaths: getFromLocalStorage(LS_KEYS.QUANT_MODERN_MATHS_RATING, 0),
    numberSystem: getFromLocalStorage(LS_KEYS.QUANT_NUMBER_SYSTEM_RATING, 0),
  };
};

// Get exam details
export const getExamDetails = () => {
  return {
    daysRemaining: getFromLocalStorage(LS_KEYS.DAYS_REMAINING, 0),
    restDays: getFromLocalStorage(LS_KEYS.REST_DAYS, 0),
  };
};

// Clear all CAT preparation data
export const clearAllData = () => {
  Object.values(LS_KEYS).forEach(key => {
    localStorage.removeItem(key);
  });
};
