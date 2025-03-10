
import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { 
  Play, Pause, FastForward, Rewind, Volume2, VolumeX, 
  Maximize, Minimize, PictureInPicture, RotateCcw 
} from "lucide-react";
import { getVideoProgress, saveVideoProgress } from "../utils/videoPlayerUtils";

interface VideoPlayerProps {
  videoUrl: string;
  videoId: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl, videoId }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLProgressElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  
  // Save progress every 5 seconds
  useEffect(() => {
    const intervalId = setInterval(() => {
      if (videoRef.current && isPlaying) {
        saveVideoProgress(videoId, videoRef.current.currentTime);
      }
    }, 5000);
    
    return () => clearInterval(intervalId);
  }, [videoId, isPlaying]);
  
  // Load saved progress when component mounts
  useEffect(() => {
    const savedTime = getVideoProgress(videoId);
    if (savedTime > 0 && videoRef.current) {
      videoRef.current.currentTime = savedTime;
      setCurrentTime(savedTime);
    }
  }, [videoId]);
  
  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };
  
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };
  
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };
  
  const handleProgressClick = (e: React.MouseEvent<HTMLProgressElement>) => {
    if (videoRef.current && progressRef.current) {
      const rect = progressRef.current.getBoundingClientRect();
      const pos = (e.clientX - rect.left) / rect.width;
      videoRef.current.currentTime = pos * duration;
    }
  };
  
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
    }
    setIsMuted(newVolume === 0);
  };
  
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };
  
  const handleFullScreen = () => {
    if (videoRef.current) {
      if (!isFullScreen) {
        if (videoRef.current.requestFullscreen) {
          videoRef.current.requestFullscreen();
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        }
      }
      setIsFullScreen(!isFullScreen);
    }
  };
  
  const handlePictureInPicture = async () => {
    if (videoRef.current) {
      try {
        if (document.pictureInPictureElement) {
          await document.exitPictureInPicture();
        } else {
          await videoRef.current.requestPictureInPicture();
        }
      } catch (error) {
        console.error("Picture-in-Picture failed:", error);
      }
    }
  };
  
  const skipForward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(videoRef.current.duration, videoRef.current.currentTime + 10);
    }
  };
  
  const skipBackward = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
    }
  };
  
  const handlePlaybackRateChange = (rate: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate;
      setPlaybackRate(rate);
    }
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };
  
  return (
    <div className="video-player-container w-full bg-gray-900 rounded-lg overflow-hidden shadow-lg">
      <div className="relative">
        <video
          ref={videoRef}
          className="w-full aspect-video"
          src={videoUrl}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onClick={handlePlayPause}
        />
        
        {/* Play/Pause Overlay Button (center of video) */}
        <div className="absolute inset-0 flex items-center justify-center">
          {!isPlaying && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/20 backdrop-blur-sm text-white p-5 rounded-full"
              onClick={handlePlayPause}
            >
              <Play size={24} />
            </motion.button>
          )}
        </div>
        
        {/* Controls */}
        <div className="controls-container bg-gradient-to-t from-black/80 to-transparent absolute bottom-0 w-full p-4 transition-opacity opacity-100 hover:opacity-100">
          {/* Progress bar */}
          <progress 
            ref={progressRef}
            className="w-full h-1 mb-2 cursor-pointer accent-cat-blue"
            value={currentTime} 
            max={duration}
            onClick={handleProgressClick}
          />
          
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              {/* Play/Pause */}
              <button 
                onClick={handlePlayPause}
                className="text-white hover:text-cat-blue transition-colors"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>
              
              {/* Skip backward */}
              <button 
                onClick={skipBackward}
                className="text-white hover:text-cat-blue transition-colors flex items-center"
              >
                <Rewind size={20} />
                <span className="text-xs ml-0.5">10</span>
              </button>
              
              {/* Skip forward */}
              <button 
                onClick={skipForward}
                className="text-white hover:text-cat-blue transition-colors flex items-center"
              >
                <FastForward size={20} />
                <span className="text-xs ml-0.5">10</span>
              </button>
              
              {/* Volume */}
              <div className="flex items-center space-x-1 group relative">
                <button onClick={toggleMute} className="text-white hover:text-cat-blue transition-colors">
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-0 group-hover:w-20 transition-all duration-300 accent-cat-blue"
                />
              </div>
              
              {/* Time */}
              <div className="text-white text-xs">
                {formatTime(currentTime)} / {formatTime(duration)}
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              {/* Playback speed */}
              <div className="relative group">
                <button className="text-white hover:text-cat-blue transition-colors text-xs px-1.5 py-0.5 border border-white/20 rounded">
                  {playbackRate}x
                </button>
                <div className="absolute right-0 bottom-full mb-1 hidden group-hover:block">
                  <div className="bg-gray-800 rounded p-1 shadow-lg">
                    {[0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map((rate) => (
                      <button
                        key={rate}
                        className={`block w-full text-left text-xs px-2 py-1 ${
                          playbackRate === rate ? 'text-cat-blue' : 'text-white'
                        } hover:bg-gray-700 rounded`}
                        onClick={() => handlePlaybackRateChange(rate)}
                      >
                        {rate}x
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Picture in Picture */}
              <button 
                onClick={handlePictureInPicture}
                className="text-white hover:text-cat-blue transition-colors"
              >
                <PictureInPicture size={20} />
              </button>
              
              {/* Fullscreen */}
              <button 
                onClick={handleFullScreen}
                className="text-white hover:text-cat-blue transition-colors"
              >
                {isFullScreen ? <Minimize size={20} /> : <Maximize size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
