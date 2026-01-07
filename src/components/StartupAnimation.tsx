import React, { useState, useEffect, useRef } from 'react';

interface StartupAnimationProps {
  onComplete: () => void;
}

const StartupAnimation: React.FC<StartupAnimationProps> = ({ onComplete }) => {
  const [isVideoEnded, setIsVideoEnded] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Fallback: If video doesn't end within 10 seconds, auto-complete
    const fallbackTimeout = setTimeout(() => {
      handleAnimationComplete();
    }, 10000);

    return () => {
      clearTimeout(fallbackTimeout);
    };
  }, []);

  const handleVideoEnded = () => {
    setIsVideoEnded(true);
    handleAnimationComplete();
  };

  const handleAnimationComplete = () => {
    setIsFadingOut(true);
    // Wait for fade out animation before calling onComplete
    setTimeout(() => {
      onComplete();
    }, 800);
  };

  const skipAnimation = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    handleAnimationComplete();
  };

  return (
    <div
      className={`fixed inset-0 z-50 bg-[#050A14] flex items-center justify-center transition-opacity duration-800 ${isFadingOut ? 'opacity-0' : 'opacity-100'
        }`}
    >
      {/* Video Animation Container */}
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        {/* The WebP Video Animation */}
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnded}
          className="w-full h-full object-contain max-w-[80vw] max-h-[80vh]"
          style={{ objectFit: 'contain' }}
        >
          {/* WebP video source - place your animation.webp in public/animation/ folder */}
          <source src="/animation/startup-animation.webp" type="video/webp" />
          {/* Fallback to MP4 if browser doesn't support WebP video */}
          <source src="/animation/startup-animation.mp4" type="video/mp4" />
          {/* Fallback message */}
          Your browser does not support the video tag.
        </video>

        {/* Subtle ambient glow behind video */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-blue-500/10 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[80px]" />
        </div>
      </div>

      {/* Glassmorphic Skip Animation Button */}
      <button
        onClick={skipAnimation}
        className="absolute bottom-8 right-8 px-6 py-3 rounded-full 
          bg-white/10 backdrop-blur-xl border border-white/20
          text-white/80 text-sm font-medium tracking-wide
          hover:bg-white/20 hover:border-white/30 hover:text-white
          transition-all duration-300 ease-out
          shadow-[0_8px_32px_rgba(0,0,0,0.3)]
          hover:shadow-[0_8px_40px_rgba(59,130,246,0.2)]
          active:scale-95"
      >
        <span className="flex items-center gap-2">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 5l7 7-7 7M5 5l7 7-7 7"
            />
          </svg>
          Skip Animation
        </span>
      </button>

      {/* Floating particles for extra ambiance */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/5 rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default StartupAnimation;