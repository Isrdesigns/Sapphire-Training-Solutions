import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

/* =============================================================================
  STYLES (Injected for Pearl Button, Banner, & Animations)
  =============================================================================
*/
const BannerStyles = () => (
  <style>{`
    /* Snake Border Animation */
    @keyframes banner-snake-spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    /* Gradient Text Shimmer */
    @keyframes gradient-shimmer {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    /* Button Blip Animation */
    @keyframes button-blip {
      0%, 100% { 
        box-shadow: 
          inset 0 0.3rem 0.9rem rgba(255, 255, 255, 0.3),
          inset 0 -0.1rem 0.3rem rgba(0, 0, 0, 0.7),
          inset 0 -0.4rem 0.9rem rgba(255, 255, 255, 0.5),
          0 0 0 0 rgba(59, 130, 246, 0);
      }
      50% { 
        box-shadow: 
          inset 0 0.3rem 0.9rem rgba(255, 255, 255, 0.4),
          inset 0 -0.1rem 0.3rem rgba(0, 0, 0, 0.7),
          inset 0 -0.4rem 0.9rem rgba(255, 255, 255, 0.6),
          0 0 15px 3px rgba(59, 130, 246, 0.6);
      }
    }
    
    /* Pearl Button Styles (Dark Theme) */
    .banner-pearl-button {
      --bg: #080808;
      --radius: 100px;
      outline: none;
      cursor: pointer;
      border: 0;
      position: relative;
      border-radius: var(--radius);
      background-color: var(--bg);
      transition: all 0.2s ease;
      animation: button-blip 1s ease-in-out infinite;
    }

    .banner-pearl-button .wrap {
      font-size: 13px; 
      font-weight: 600; 
      color: rgba(255, 255, 255, 0.95);
      padding: 8px 20px; 
      border-radius: inherit;
      position: relative;
      overflow: hidden;
      white-space: nowrap;
    }

    .banner-pearl-button .wrap p {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      margin: 0;
      z-index: 2;
      position: relative;
    }

    .banner-pearl-button .wrap::before {
      content: "";
      position: absolute;
      left: -15%;
      right: -15%;
      bottom: 25%;
      top: -100%;
      border-radius: 50%;
      background-color: rgba(255, 255, 255, 0.15);
      transition: all 0.3s ease;
    }

    .banner-pearl-button:hover {
      animation: none;
      box-shadow: 
        inset 0 0.3rem 0.9rem rgba(255, 255, 255, 0.5),
        inset 0 -0.1rem 0.3rem rgba(0, 0, 0, 0.7),
        inset 0 -0.4rem 0.9rem rgba(255, 255, 255, 0.7),
        0 0 20px 5px rgba(59, 130, 246, 0.5);
    }

    .banner-pearl-button:hover .wrap::before {
      transform: translateY(-5%);
    }

    .banner-pearl-button:hover .wrap p {
      text-shadow: 0 0 12px rgba(255, 255, 255, 0.9);
    }
  `}</style>
);

const FlagshipBanner = () => {
  const scrollToProgram = () => {
    const element = document.getElementById('featured-flagship-program');
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <BannerStyles />
      {/* Outer container: Explicitly White background to create the 'popover' feel on the page.
                Slim height, nearly full width. */}
      <div className="w-full py-6 px-3 sm:px-6 bg-white flex justify-center relative z-20">

        {/* The 'Capsule' Component: Dark background, rounded corners, snake border */}
        <div className="relative w-full max-w-[98%] rounded-full group">

          {/* 1. SNAKE BORDER EFFECT */}
          <div className="absolute -inset-[2px] rounded-full overflow-hidden z-0 pointer-events-none">
            <div
              className="absolute inset-[-100%] opacity-100 will-change-transform"
              style={{
                background: 'conic-gradient(from 0deg, transparent 0deg 270deg, #3B82F6 300deg, #8B5CF6 330deg, #3B82F6 360deg)',
                animation: 'banner-snake-spin 4s linear infinite',
              }}
            />
          </div>

          {/* 2. MAIN BANNER BODY - Dark Theme matching Flagship Card */}
          <div className="relative z-10 bg-[#050A14] rounded-full py-3 px-5 sm:px-8 shadow-[0_10px_40px_-10px_rgba(59,130,246,0.3)] flex items-center justify-between gap-4">

            {/* Background subtle effects */}
            <div className="absolute inset-0 rounded-full overflow-hidden pointer-events-none">
              <div className="absolute top-0 left-[20%] w-[30%] h-full bg-blue-600/20 blur-[40px] rounded-full" />
              <div className="absolute bottom-0 right-[10%] w-[25%] h-full bg-purple-600/20 blur-[40px] rounded-full" />
              <div className="absolute inset-0 opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
            </div>

            {/* LEFT: Intriguing Text */}
            <div className="flex items-center gap-4 relative z-20">
              {/* Animated Badge */}
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                <Sparkles size={12} className="text-yellow-400 animate-pulse" />
                <span className="text-[10px] font-bold tracking-[0.1em] uppercase text-yellow-100/90">New Launch</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                <h3
                  className="text-sm sm:text-base font-bold tracking-tight"
                  style={{
                    background: 'linear-gradient(90deg, #FFFFFF, #E0E7FF, #A5B4FC, #818CF8, #A5B4FC, #E0E7FF, #FFFFFF)',
                    backgroundSize: '200% 100%',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    animation: 'gradient-shimmer 3s linear infinite',
                  }}
                >
                  Introducing the Future-Ready Career Capsule
                </h3>
                <p className="hidden md:block text-white/40 text-xs font-medium">
                  The ultimate executive transformation for the AI era.
                </p>
              </div>
            </div>

            {/* RIGHT: Pearl Capsule Button with Blip */}
            <div className="shrink-0 relative z-20">
              <button onClick={scrollToProgram} className="banner-pearl-button group">
                <div className="wrap">
                  <p>
                    Explore Program
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform text-blue-300" />
                  </p>
                </div>
              </button>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default FlagshipBanner;
