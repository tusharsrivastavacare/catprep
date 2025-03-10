
// Key for storing video progress in localStorage
const VIDEO_PROGRESS_KEY = 'cat_video_progress';

// Interface for video progress data
export interface VideoProgressData {
  [videoId: string]: number; // videoId: timestamp in seconds
}

// Get saved progress for a video
export const getVideoProgress = (videoId: string): number => {
  try {
    const progressData: VideoProgressData = JSON.parse(
      localStorage.getItem(VIDEO_PROGRESS_KEY) || '{}'
    );
    return progressData[videoId] || 0;
  } catch (error) {
    console.error('Error getting video progress:', error);
    return 0;
  }
};

// Save progress for a video
export const saveVideoProgress = (videoId: string, timestamp: number): void => {
  try {
    const progressData: VideoProgressData = JSON.parse(
      localStorage.getItem(VIDEO_PROGRESS_KEY) || '{}'
    );
    progressData[videoId] = timestamp;
    localStorage.setItem(VIDEO_PROGRESS_KEY, JSON.stringify(progressData));
  } catch (error) {
    console.error('Error saving video progress:', error);
  }
};

// Clear progress for a video
export const clearVideoProgress = (videoId: string): void => {
  try {
    const progressData: VideoProgressData = JSON.parse(
      localStorage.getItem(VIDEO_PROGRESS_KEY) || '{}'
    );
    if (progressData[videoId]) {
      delete progressData[videoId];
      localStorage.setItem(VIDEO_PROGRESS_KEY, JSON.stringify(progressData));
    }
  } catch (error) {
    console.error('Error clearing video progress:', error);
  }
};
