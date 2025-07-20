"use client";

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface LandingPageProps {
  onEnterGlobe: () => void;
  isTransitioning: boolean;
  onAIClick?: () => void;
  shouldReverseDivider?: boolean;
  lastClickedSide?: 'left' | 'right' | null;
}

const LandingPage: React.FC<LandingPageProps> = ({ 
  onEnterGlobe, 
  isTransitioning,
  onAIClick = () => {}, // Default empty function if not provided
  shouldReverseDivider = false,
  lastClickedSide = null
}) => {
  const [isRightHovered, setIsRightHovered] = useState(false);
  const [isLeftHovered, setIsLeftHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const dividerRef = useRef<HTMLDivElement>(null);
  const globeContainerRef = useRef<HTMLDivElement>(null);
  
  // Add state to track if a side has been clicked
  const [rightClicked, setRightClicked] = useState(false);
  const [leftClicked, setLeftClicked] = useState(false);
  
  // Handle client-side only state
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Reverse animation function
  const reverseDividerAnimation = (side: 'left' | 'right') => {
    if (!dividerRef.current) return;
    
    // Ensure divider is visible and has enhanced glow during reverse animation
    dividerRef.current.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
    dividerRef.current.style.opacity = '1';
    
    const tl = gsap.timeline({
      onComplete: () => {
        // Reset all states after reverse animation completes
        setRightClicked(false);
        setLeftClicked(false);
        setIsRightHovered(false);
        setIsLeftHovered(false);
        
        // Restore original pulsing animation and center position
        if (dividerRef.current) {
          dividerRef.current.style.animation = 'dividerGlow 3s infinite ease-in-out';
          gsap.set(dividerRef.current, {
            left: '50%',
            transform: 'translateX(-50%)',
            opacity: 1
          });
        }
      }
    });
    
    // Animate the divider back to center (match forward animation timing)
    tl.to(dividerRef.current, {
      left: '50%',
      transform: 'translateX(-50%)',
      duration: 1, // Match forward animation duration
      ease: 'power2.inOut',
      opacity: 1
    });
    
    if (side === 'right') {
      // Coming back from photography - left side slides in WITH the divider movement
      tl.to('.left-side', {
        x: '0%',
        opacity: 1,
        duration: 1, // Match forward animation duration
        ease: 'power2.inOut' // Same easing as divider
      }, 0); // Start at the same time as divider
      
      // Right side (visited) fades in when divider is almost centered
      tl.to('.right-side', {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
      }, 0.7); // Start when divider is almost centered (adjusted for 1s duration)
      
    } else {
      // Coming back from AI - right side slides in WITH the divider movement
      tl.to('.right-side', {
        x: '0%',
        opacity: 1,
        duration: 1, // Match forward animation duration
        ease: 'power2.inOut' // Same easing as divider
      }, 0); // Start at the same time as divider
      
      // Left side (visited) fades in when divider is almost centered
      tl.to('.left-side', {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out'
      }, 0.7); // Start when divider is almost centered (adjusted for 1s duration)
    }
  };

  // Handle reverse divider animation
  useEffect(() => {
    if (shouldReverseDivider && lastClickedSide && dividerRef.current) {
      // Start with NO text visible and set initial positions for reverse animation
      if (lastClickedSide === 'right') {
        // Coming back from photography
        gsap.set(dividerRef.current, {
          left: '0%',
          transform: 'translateX(0%)'
        });
        // Set left side to come from off-screen left (reverse of going left)
        gsap.set('.left-side', { x: '-100%', opacity: 0 });
        // Right side starts invisible but in position
        gsap.set('.right-side', { x: '0%', opacity: 0 });
      } else {
        // Coming back from AI
        gsap.set(dividerRef.current, {
          left: '100%',
          transform: 'translateX(-100%)'
        });
        // Set right side to come from off-screen right (reverse of going right)
        gsap.set('.right-side', { x: '100%', opacity: 0 });
        // Left side starts invisible but in position
        gsap.set('.left-side', { x: '0%', opacity: 0 });
      }
      
      // Start the reverse animation immediately
      reverseDividerAnimation(lastClickedSide);
    }
  }, [shouldReverseDivider, lastClickedSide]);
  
  // Helper functions for hover handlers that respect clicked state
  const handleRightHover = () => {
    if (!rightClicked) {
      setIsRightHovered(true);
    }
  };
  
  const handleRightLeave = () => {
    if (!rightClicked) {
      setIsRightHovered(false);
    }
  };
  
  const handleLeftHover = () => {
    if (!leftClicked) {
      setIsLeftHovered(true);
    }
  };
  
  const handleLeftLeave = () => {
    if (!leftClicked) {
      setIsLeftHovered(false);
    }
  };
  
  // Animation for divider when section is clicked
  const animateDividerForPhotoClick = () => {
    if (dividerRef.current) {
      // Create a timeline for synchronized animations
      const tl = gsap.timeline({
        onComplete: () => {
          // Stop the pulsing animation after transition completes
          if (dividerRef.current) {
            dividerRef.current.style.animation = 'none';
            dividerRef.current.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.4)'; // Static glow effect
          }
        }
      });
      
      // Switch to enhanced glow during animation
      dividerRef.current.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
      
      // Move divider from center to left edge and keep it visible - no bounce
      tl.to(dividerRef.current, {
        left: '0',
        transform: 'translateX(0)',
        duration: 1,
        ease: 'power2.inOut',
        opacity: 1 // Keep divider visible
      });
      
      // Animate the left side to move with divider
      tl.to('.left-side', {
        x: '-100%',
        opacity: 0,
        duration: 1,
        ease: 'power2.inOut'
      }, 0); // Start at the same time as the divider
      
      // Animate the right side to expand
      tl.to('.right-side', {
        width: '100%',
        paddingLeft: 0,
        x: '-50%', // Move to center
        duration: 1,
        ease: 'power2.inOut'
      }, 0); // Start at the same time as the divider
      
      // No globe animation needed anymore
    }
  };
  
  const animateDividerForAIClick = () => {
    if (dividerRef.current) {
      // Create a timeline for synchronized animations
      const tl = gsap.timeline({
        onComplete: () => {
          // Stop the pulsing animation after transition completes
          if (dividerRef.current) {
            dividerRef.current.style.animation = 'none';
            dividerRef.current.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.4)'; // Static glow effect
          }
        }
      });
      
      // Switch to enhanced glow during animation
      dividerRef.current.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
      
      // Move the divider from center to right edge and keep it visible - no bounce
      tl.to(dividerRef.current, {
        left: '100%',
        transform: 'translateX(-100%)',
        duration: 1,
        ease: 'power2.inOut',
        opacity: 1 // Keep divider visible
      });
      
      // Animate the right side to move with divider
      tl.to('.right-side', {
        x: '100%',
        opacity: 0,
        duration: 1,
        ease: 'power2.inOut'
      }, 0); // Start at the same time as the divider
      
      // Animate the left side to expand
      tl.to('.left-side', {
        width: '100%',
        paddingRight: 0,
        x: '50%', // Move to center
        duration: 1,
        ease: 'power2.inOut'
      }, 0); // Start at the same time as the divider
    }
  };
  
  const handlePhotoClick = () => {
    // When clicked, ensure PHOTOGRAPHY text is shown and stays that way
    setIsRightHovered(true);
    setRightClicked(true); // Mark as clicked to prevent hover state changes
    
    // Make sure the divider has the pulsing animation before we start the transition
    if (dividerRef.current) {
      dividerRef.current.style.animation = 'dividerGlow 3s infinite ease-in-out';
    }
    
    animateDividerForPhotoClick();
    // Don't invoke the callback here - we'll let the parent component handle the timing
    // The parent now has its own timing for the border animation
    onEnterGlobe();
  };
  
  const handleAIClick = () => {
    // When clicked, ensure AI text is shown and stays that way
    setIsLeftHovered(true);
    setLeftClicked(true); // Mark as clicked to prevent hover state changes
    
    // Make sure the divider has the pulsing animation before we start the transition
    if (dividerRef.current) {
      dividerRef.current.style.animation = 'dividerGlow 3s infinite ease-in-out';
    }
    
    animateDividerForAIClick();
    // Don't invoke the callback here - we'll let the parent component handle the timing
    // The parent now has its own timing for the border animation
    onAIClick();
  };

  return (
    <div className={`relative h-full flex ${isTransitioning ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000`}>
      {!isMounted ? (
        // Server-side rendering placeholder with matching structure
        <div className="w-full flex relative">
          <div className="flex-1"></div>
          <div className="w-px"></div>
          <div className="flex-1"></div>
        </div>
      ) : (
        <div className="w-full flex relative">
          {/* Left Side - ANKUR/AI */}
          <div className="left-side flex-1 flex items-center justify-end pr-8 relative z-10">
            <div className="text-right">
              <p className="text-lg text-white/70 mb-8 tracking-wider">WELCOME TO</p>
              <div className="flex flex-col items-end">
                <div 
                  className="cursor-pointer relative h-[1.1em] mb-8"
                  onMouseEnter={handleLeftHover}
                  onMouseLeave={handleLeftLeave}
                  onClick={handleAIClick}
                >
                  <div className="relative w-[8rem] h-[1.1em]">
                    <h1 
                      className={`text-7xl font-bold text-white tracking-wider font-sans absolute top-0 right-0 transition-all duration-300 ${
                        isLeftHovered ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
                      }`}
                    >
                      ANKUR
                    </h1>
                    <h1 
                      className={`text-7xl font-bold text-white tracking-wider font-sans absolute top-0 right-0 transition-all duration-300 ${
                        isLeftHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                      }`}
                    >
                      AI
                    </h1>
                  </div>
                </div>
                <p className="text-sm text-white/50 mt-8 tracking-widest relative z-10">WEBSITE</p>
              </div>
            </div>
          </div>

          {/* Center Divider - Translucent Glass Effect */}
          <div 
            ref={dividerRef}
            className="w-2 bg-gradient-to-b from-transparent via-white/30 to-transparent backdrop-blur-sm absolute left-1/2 -translate-x-1/2 top-0 bottom-0 z-20 divider-glow transition-opacity"
            style={{ 
              willChange: 'left, transform, opacity',
              opacity: 1,
              animation: 'dividerGlow 3s infinite ease-in-out'
            }}
          >
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
          </div>

          {/* Right Side - PRASAD/PHOTOGRAPHY + Earth Horizon */}
          <div className="right-side flex-1 flex items-center justify-start pl-8 relative">
            {/* Text */}
            <div className="text-left relative z-10">
              <p className="text-lg text-white/70 mb-8 tracking-wider">EXPLORE</p>
              <div className="flex flex-col items-start">
                <div 
                  className="cursor-pointer relative h-[1.1em] mb-8"
                  onMouseEnter={handleRightHover}
                  onMouseLeave={handleRightLeave}
                  onClick={handlePhotoClick}
                >
                  <div className="relative w-[20rem] h-[1.1em]">
                    <h1 
                      className={`text-7xl font-bold text-white tracking-wider font-sans absolute top-0 left-0 transition-all duration-300 ${
                        isRightHovered ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
                      }`}
                    >
                      PRASAD
                    </h1>
                    <h1 
                      className={`text-7xl font-bold text-white tracking-wider font-sans absolute top-0 left-0 whitespace-nowrap transition-all duration-300 ${
                        isRightHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                      }`}
                    >
                      PHOTOGRAPHY
                    </h1>
                  </div>
                </div>
                <p className="text-sm text-white/50 mt-8 tracking-widest relative z-10">PORTFOLIO</p>
              </div>
            </div>{/* Gradient background instead of globe */}
            <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-radial from-blue-900/30 to-transparent opacity-50 z-0"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;