"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { DynamicMagnetLines } from './DynamicMagnetLines';

interface LandingPageProps {
  onEnterGlobe: () => void;
  isTransitioning: boolean;
  onAIClick?: () => void;
  shouldReverseDivider?: boolean;
  lastClickedSide?: 'left' | 'right' | null;
  hideLandingText?: boolean;
  currentView?: 'landing' | 'selection' | 'gallery' | 'globe' | 'favorites' | 'category' | 'ai' | 'ai-selection' | 'interactive-map';
}

const LandingPage: React.FC<LandingPageProps> = ({ 
  onEnterGlobe, 
  isTransitioning,
  onAIClick = () => {}, // Default empty function if not provided
  shouldReverseDivider = false,
  lastClickedSide = null,
  hideLandingText = false,
  currentView = 'landing'
}) => {
  const [isRightHovered, setIsRightHovered] = useState(false);
  const [isLeftHovered, setIsLeftHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const dividerRef = useRef<HTMLDivElement>(null);
  
  // Add state to track if a side has been clicked
  const [rightClicked, setRightClicked] = useState(false);
  const [leftClicked, setLeftClicked] = useState(false);
  
  // Tutorial states
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialFading, setTutorialFading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [windowWidth, setWindowWidth] = useState(0);
  const [animationCenter, setAnimationCenter] = useState({ x: 50, y: 50 });
  const tutorialTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastMouseMoveRef = useRef<number>(Date.now());
  
  // Handle client-side only state
  useEffect(() => {
    setIsMounted(true);
    // Fade in the landing page immediately
    setIsVisible(true);
    // Delay tutorial timer to start after dot-to-divider animation completes
    // Wait 1 second after landing page loads to give user time to see the result
    setTimeout(() => {
      startTutorialTimer();
    }, 1000);
  }, []);

  // Track window width for tooltip positioning
  useEffect(() => {
    const updateWindowWidth = () => setWindowWidth(window.innerWidth);
    updateWindowWidth();
    window.addEventListener('resize', updateWindowWidth);
    return () => window.removeEventListener('resize', updateWindowWidth);
  }, []);

  // Start tutorial timer
  const startTutorialTimer = () => {
    if (tutorialTimeoutRef.current) {
      clearTimeout(tutorialTimeoutRef.current);
    }
    
    tutorialTimeoutRef.current = setTimeout(() => {
      setShowTutorial(true);
      setTutorialFading(false);
    }, 2000); // Show tutorial after 2 seconds of no mouse movement
  };

  // Hide tutorial with animation
  const hideTutorial = useCallback(() => {
    if (showTutorial && !tutorialFading) {
      setTutorialFading(true);
      setTimeout(() => {
        setShowTutorial(false);
        setTutorialFading(false);
      }, 300); // Wait for fade-out animation
    }
  }, [showTutorial, tutorialFading]);

  // Handle mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      lastMouseMoveRef.current = Date.now();
      
      // Capture animation center on first mouse movement for magnetic lines radial animation
      if (currentView === 'landing' && !rightClicked && !leftClicked) {
        const xPercent = (e.clientX / window.innerWidth) * 100;
        const yPercent = (e.clientY / window.innerHeight) * 100;
        setAnimationCenter({ x: xPercent, y: yPercent });
      }
      
      // If tutorial is showing and user moves mouse, hide it
      if (showTutorial) {
        hideTutorial();
      }
      
      // If no interaction is happening, restart tutorial timer
      if (!rightClicked && !leftClicked && !showTutorial && !tutorialFading) {
        startTutorialTimer();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (tutorialTimeoutRef.current) {
        clearTimeout(tutorialTimeoutRef.current);
      }
    };
  }, [rightClicked, leftClicked, showTutorial, tutorialFading, hideTutorial, currentView]);

  // Reset click states when shouldReverseDivider is true (coming back to landing)
  useEffect(() => {
    if (shouldReverseDivider) {
      setRightClicked(false);
      setLeftClicked(false);
      // Restart tutorial timer when coming back to landing
      if (!showTutorial && !tutorialFading) {
        startTutorialTimer();
      }
    }
  }, [shouldReverseDivider, showTutorial, tutorialFading]);

  // Reverse divider animation when coming back to landing
  useEffect(() => {
    if (shouldReverseDivider) {
      // Reset click states when coming back to landing
      setRightClicked(false);
      setLeftClicked(false);
      setIsRightHovered(false);
      setIsLeftHovered(false);
      
      // Trigger reverse animation
      if (lastClickedSide) {
        reverseDividerAnimation(lastClickedSide);
      }
    }
  }, [shouldReverseDivider, lastClickedSide]);

  // Divider animation functions
  const animateDividerForPhotoClick = () => {
    if (!dividerRef.current) return;
    
    const divider = dividerRef.current;

    // Create a timeline for synchronized animations
    const tl = gsap.timeline({
      onComplete: () => {
        // Stop the pulsing animation after transition completes
        if (divider) {
          divider.style.animation = 'none';
          divider.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.4)'; // Static glow effect
        }
      }
    });
    
    // Switch to enhanced glow during animation
    divider.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
    
    // Move divider from center to left edge and keep it visible
    tl.to(divider, {
      left: '0',
      transform: 'translateX(0)',
      duration: 1,
      ease: 'power2.inOut',
      opacity: 1
    });
    
    // Move light beam container with the divider
    tl.to('.light-beam-container', {
      left: '0',
      transform: 'translateX(0)',
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Move DISCOVER text with the divider
    tl.to('.discover-text', {
      left: '0',
      transform: 'translateX(0) translateY(-50%)',
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Hide right light beam and keep left light beam
    tl.to('.right-light-beam', {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.inOut'
    }, 0);
    
    // Animate the left side text to move with divider
    tl.to('.left-side', {
      x: '-100%',
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Move ANKUR text to follow the divider (divider goes to left edge, so ANKUR should too)
    tl.to('.ankur-text', {
      right: 'calc(100% - 0px)', // Move to align with left edge
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Animate the right side to expand
    tl.to('.right-side', {
      width: '100%',
      paddingLeft: 0,
      x: '-50%', // Move to center
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
  };
  
  const animateDividerForAIClick = () => {
    if (!dividerRef.current) return;
    
    const divider = dividerRef.current;

    // Create a timeline for synchronized animations
    const tl = gsap.timeline({
      onComplete: () => {
        // Stop the pulsing animation after transition completes
        if (divider) {
          divider.style.animation = 'none';
          divider.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.4)'; // Static glow effect
        }
      }
    });
    
    // Switch to enhanced glow during animation
    divider.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
    
    // Move the divider from center to right edge and keep it visible
    tl.to(divider, {
      left: '100%',
      transform: 'translateX(-100%)',
      duration: 1,
      ease: 'power2.inOut',
      opacity: 1
    });
    
    // Move light beam container with the divider
    tl.to('.light-beam-container', {
      left: '100%',
      transform: 'translateX(-100%)',
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Move DISCOVER text with the divider
    tl.to('.discover-text', {
      left: '100%',
      transform: 'translateX(-100%) translateY(-50%)',
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Hide left light beam and keep right light beam
    tl.to('.left-light-beam', {
      opacity: 0,
      duration: 0.5,
      ease: 'power2.inOut'
    }, 0);
    
    // Animate the right side text to move with divider
    tl.to('.right-side', {
      x: '100%',
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Move PRASAD text to follow the divider (divider goes to right edge, so PRASAD should too)
    tl.to('.prasad-text', {
      left: 'calc(100% - 0px)', // Move to align with right edge
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Animate the left side to expand
    tl.to('.left-side', {
      width: '100%',
      paddingRight: 0,
      x: '50%', // Move to center
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
  };

  // Reverse animation function
  const reverseDividerAnimation = (side: 'left' | 'right') => {
    if (!dividerRef.current) return;
    
    const divider = dividerRef.current;

    // Kill any existing animations first
    gsap.killTweensOf(divider);
    gsap.killTweensOf('.left-side');
    gsap.killTweensOf('.right-side');
    gsap.killTweensOf('.light-beam-container');
    gsap.killTweensOf('.left-light-beam');
    gsap.killTweensOf('.right-light-beam');
    gsap.killTweensOf('.discover-text');
    gsap.killTweensOf('.ankur-text');
    gsap.killTweensOf('.prasad-text');
    
    // Ensure divider is visible and has enhanced glow during reverse animation
    divider.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
    divider.style.opacity = '1';
    divider.style.visibility = 'visible';
    
    const tl = gsap.timeline({
      onComplete: () => {
        // Reset all states after reverse animation completes
        setRightClicked(false);
        setLeftClicked(false);
        setIsRightHovered(false);
        setIsLeftHovered(false);
        
        // Restore original pulsing animation and center position
        if (divider) {
          divider.style.animation = 'dividerGlow 3s infinite ease-in-out';
          gsap.set(divider, {
            left: '50%',
            transform: 'translateX(-50%)',
            opacity: 1,
            visibility: 'visible'
          });
        }
        
        // Reset light beam container and beams
        gsap.set('.light-beam-container', { left: '50%', transform: 'translateX(-50%)' });
        gsap.set('.left-light-beam', { opacity: 1 });
        gsap.set('.right-light-beam', { opacity: 1 });
        
        // Reset DISCOVER text position
        gsap.set('.discover-text', { left: '50%', transform: 'translateX(-50%) translateY(-50%)' });
        
        // Reset side text positions
        gsap.set('.ankur-text', { right: '0px' });
        gsap.set('.prasad-text', { left: '0px' });
        
        // Ensure both sides are properly reset
        gsap.set('.left-side', { x: '0%', opacity: 1, width: '50%', paddingRight: '' });
        gsap.set('.right-side', { x: '0%', opacity: 1, width: '50%', paddingLeft: '' });
      }
    });
    
    // Animate the divider back to center
    tl.to(divider, {
      left: '50%',
      transform: 'translateX(-50%)',
      duration: 1,
      ease: 'power2.inOut',
      opacity: 1
    });
    
    // Move light beam container back to center
    tl.to('.light-beam-container', {
      left: '50%',
      transform: 'translateX(-50%)',
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Move DISCOVER text back to center
    tl.to('.discover-text', {
      left: '50%',
      transform: 'translateX(-50%) translateY(-50%)',
      duration: 1,
      ease: 'power2.inOut'
    }, 0);
    
    // Restore both light beams
    tl.to('.left-light-beam', {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.inOut'
    }, 0.5);
    
    tl.to('.right-light-beam', {
      opacity: 1,
      duration: 0.5,
      ease: 'power2.inOut'
    }, 0.5);
    
    if (side === 'right') {
      // Coming back from photography - left side slides in WITH the divider movement
      tl.to('.left-side', {
        x: '0%',
        opacity: 1,
        width: '50%',
        paddingRight: '',
        duration: 1,
        ease: 'power2.inOut'
      }, 0);
      
      // ANKUR text slides back in with the divider (from left edge back to center)
      tl.to('.ankur-text', {
        right: '0px',
        duration: 1,
        ease: 'power2.inOut'
      }, 0);
      
      // Right side returns to normal
      tl.to('.right-side', {
        x: '0%',
        width: '50%',
        paddingLeft: '',
        duration: 1,
        ease: 'power2.inOut'
      }, 0);
    } else {
      // Coming back from AI - right side slides in WITH the divider movement
      tl.to('.right-side', {
        x: '0%',
        opacity: 1,
        width: '50%',
        paddingLeft: '',
        duration: 1,
        ease: 'power2.inOut'
      }, 0);
      
      // PRASAD text slides back in with the divider (from right edge back to center)
      tl.to('.prasad-text', {
        left: '0px',
        duration: 1,
        ease: 'power2.inOut'
      }, 0);
      
      // Left side returns to normal
      tl.to('.left-side', {
        x: '0%',
        width: '50%',
        paddingRight: '',
        duration: 1,
        ease: 'power2.inOut'
      }, 0);
    }
  };

  const handleLeftHover = () => {
    if (!isTransitioning && !rightClicked && !leftClicked) {
      setIsLeftHovered(true);
      // Hide tutorial when user starts interacting
      if (showTutorial) {
        hideTutorial();
      }
    }
  };

  const handleLeftLeave = () => {
    if (!isTransitioning && !rightClicked && !leftClicked) {
      setIsLeftHovered(false);
    }
  };

  const handleRightHover = () => {
    if (!isTransitioning && !rightClicked && !leftClicked) {
      setIsRightHovered(true);
      // Hide tutorial when user starts interacting
      if (showTutorial) {
        hideTutorial();
      }
    }
  };

  const handleRightLeave = () => {
    if (!isTransitioning && !rightClicked && !leftClicked) {
      setIsRightHovered(false);
    }
  };

  const handlePhotoClick = () => {
    if (!isTransitioning && !rightClicked && !leftClicked) {
      // When clicked, ensure PHOTOGRAPHY text is shown and stays that way
      setIsRightHovered(true);
      setRightClicked(true); // Mark as clicked to prevent hover state changes
      
      // Make sure the divider has the pulsing animation before we start the transition
      if (dividerRef.current) {
        dividerRef.current.style.animation = 'dividerGlow 3s infinite ease-in-out';
      }
      
      // Trigger the divider animation
      animateDividerForPhotoClick();
      
      // Trigger the parent callback
      onEnterGlobe();
    }
  };

  const handleAIClick = () => {
    if (!isTransitioning && !rightClicked && !leftClicked) {
      // When clicked, ensure AI text is shown and stays that way
      setIsLeftHovered(true);
      setLeftClicked(true); // Mark as clicked to prevent hover state changes
      
      // Make sure the divider has the pulsing animation before we start the transition
      if (dividerRef.current) {
        dividerRef.current.style.animation = 'dividerGlow 3s infinite ease-in-out';
      }
      
      // Trigger the divider animation
      animateDividerForAIClick();
      
      // Trigger the callback
      onAIClick();
    }
  };

  return (
    <div className={`relative h-full flex transition-opacity duration-300 ${
      isVisible ? 'opacity-100' : 'opacity-0'
    } ${isTransitioning ? 'opacity-0' : ''}`}>
      {/* DynamicMagnetLines background - only show when on landing page and not during animations */}
      {currentView === 'landing' && !rightClicked && !leftClicked && !hideLandingText && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <mask id="ovalMask">
                <rect width="100%" height="100%" fill="black" />
                <ellipse 
                  cx="50%" 
                  cy="50%" 
                  rx="35%" 
                  ry="18%" 
                  fill="white"
                />
              </mask>
            </defs>
          </svg>
          <div style={{ mask: 'url(#ovalMask)', WebkitMask: 'url(#ovalMask)' }}>
            <DynamicMagnetLines
              rows={15}
              columns={20}
              lineColor="#efefef"
              lineWidth="2px"
              lineHeight="20px"
              baseAngle={-15}
              className="opacity-20"
              animateIn={false}
              animationCenter={{ x: 50, y: 50 }}
            />
          </div>
        </div>
      )}

      {/* Oval border outline - split into left and right halves */}
      {/* Removed oval shapes as requested */}
      
      {/* Tutorial tooltip */}
      {showTutorial && isMounted && !rightClicked && !leftClicked && (
        <div 
          className="fixed z-[10000] pointer-events-none"
          style={{
            left: mousePosition.x + 20,
            top: mousePosition.y - 50,
            transform: mousePosition.x > windowWidth / 2 ? 'translateX(-100%) translateX(-40px)' : 'none'
          }}
        >
          <div className={`bg-black/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg shadow-lg max-w-xs border border-white/20 ${
            tutorialFading ? 'animate-tutorial-fade-out' : 'animate-tutorial-slide-in'
          }`}>
            <div className="text-sm font-medium">Move around and choose a side</div>
            <div className="text-xs text-white/70 mt-1">Hover over Ankur or Prasad</div>
            {/* Arrow pointing to cursor */}
            <div 
              className="absolute w-0 h-0 border-l-[8px] border-r-[8px] border-t-[8px] border-l-transparent border-r-transparent border-t-black/90"
              style={{
                bottom: '-8px',
                left: mousePosition.x > windowWidth / 2 ? 'calc(100% - 20px)' : '20px'
              }}
            />
          </div>
        </div>
      )}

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
            {/* Oval-shaped hover area - left half only */}
            <div 
              className="absolute cursor-pointer"
              style={{
                left: '15%',
                right: '0%',
                top: '32%',
                bottom: '32%',
                borderRadius: '50% 0 0 50%',
                clipPath: 'ellipse(70% 36% at 35% 50%)'
              }}
              onMouseEnter={handleLeftHover}
              onMouseLeave={handleLeftLeave}
              onClick={handleAIClick}
            />
            <div className="text-right pointer-events-none">
              <div className="relative h-[1.5em] mb-8">
                <p className={`text-sm sm:text-base md:text-lg text-white/70 tracking-wider transition-all duration-300 absolute top-0 right-0 ${
                  hideLandingText ? 'opacity-0' :
                  isLeftHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                }`}>EXPLORE MY</p>
              </div>
              <div className="flex flex-col items-end">
                <div 
                  className="relative h-[1.1em] mb-8"
                >
                  <div className="relative w-[8rem] h-[1.1em]">
                    <h1 
                      className={`ankur-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider font-sans absolute top-0 right-0 transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' : 
                        isRightHovered ? 'opacity-0' :
                        isLeftHovered ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
                      }`}
                    >
                      ANKUR
                    </h1>
                    <h1 
                      className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-blue-200 tracking-wider font-sans absolute top-0 right-0 transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' :
                        isLeftHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                      }`}
                    >
                      AI
                    </h1>
                  </div>
                </div>
                <div className="relative h-[1.5em] mt-8">
                  <p className={`text-xs sm:text-sm text-white/60 tracking-widest transition-all duration-300 absolute top-0 right-0 whitespace-nowrap ${
                    hideLandingText ? 'opacity-0' : 
                    isRightHovered ? 'opacity-0' : 'opacity-100'
                  }`}>WEBSITE</p>
                </div>
              </div>
            </div>
          </div>

          {/* Simple center divider - with animation */}
          <div 
            ref={dividerRef}
            className={`bg-gradient-to-b from-transparent via-white/30 to-transparent backdrop-blur-sm absolute left-1/2 -translate-x-1/2 divider-glow transition-all duration-500 ease-in-out z-20 ${
              isLeftHovered || isRightHovered ? 'top-0 bottom-0' : 'top-[15%] bottom-[15%]'
            }`}
            style={{ 
              width: '8px',
              willChange: 'width',
              opacity: 1,
              animation: 'dividerGlow 3s infinite ease-in-out'
            }}
          >
            <div className="absolute inset-0 bg-white/20 backdrop-blur-sm"></div>
            
            {/* DISCOVER text centered on divider */}
            <div className={`discover-text absolute left-1/2 top-1/2 -translate-x-1/2 text-center transition-all duration-500 ${
              hideLandingText ? 'opacity-0' : 
              (isLeftHovered || isRightHovered) ? 'opacity-0' : 'opacity-100'
            } z-15`}
            style={{ marginTop: '-80px' }}
            >
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/80 tracking-wider whitespace-nowrap">DISCOVER</p>
            </div>
          </div>

          {/* Light beam glow that follows the divider dimensions */}
          <div className={`light-beam-container absolute left-1/2 -translate-x-1/2 transition-all duration-500 ease-in-out z-10 pointer-events-none ${
            isLeftHovered || isRightHovered ? 'top-0 bottom-0' : 'top-[15%] bottom-[15%]'
          }`}>
            {/* Left side glow emanating from divider */}
            <div className="left-light-beam absolute top-0 bottom-0 right-0 w-64 h-full pointer-events-none">
               <motion.div
                  initial={{ opacity: 0.3, width: '128px' }}
                  animate={{ 
                    opacity: isRightHovered ? 0 : (isLeftHovered ? 0.6 : [0.3, 0.5]),
                    width: isRightHovered ? '128px' : (isLeftHovered ? '384px' : '256px')
                  }}
                  transition={{
                     duration: (isLeftHovered || isRightHovered) ? 0.3 : 4,
                     ease: "easeInOut",
                     repeat: (isLeftHovered || isRightHovered) ? 0 : Infinity,
                     repeatType: "reverse"
                  }}
                  className="absolute top-0 bottom-0 right-0 h-full bg-gradient-to-l from-blue-400/40 via-blue-500/20 via-blue-600/10 to-transparent pointer-events-none"
                  style={{
                    maskImage: 'linear-gradient(to bottom, transparent 0%, white 15%, white 85%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 15%, white 85%, transparent 100%)'
                  }}
               />
               <motion.div
                  initial={{ opacity: 0.2, width: '96px' }}
                  animate={{ 
                    opacity: isRightHovered ? 0 : (isLeftHovered ? 0.4 : [0.2, 0.35]),
                    width: isRightHovered ? '96px' : (isLeftHovered ? '288px' : '192px')
                  }}
                  transition={{
                     duration: (isLeftHovered || isRightHovered) ? 0.3 : 5,
                     ease: "easeInOut",
                     repeat: (isLeftHovered || isRightHovered) ? 0 : Infinity,
                     repeatType: "reverse"
                  }}
                  className="absolute top-0 bottom-0 right-0 h-full bg-gradient-to-l from-blue-300/30 via-blue-400/15 to-transparent blur-sm pointer-events-none"
                  style={{
                    maskImage: 'linear-gradient(to bottom, transparent 0%, white 20%, white 80%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 20%, white 80%, transparent 100%)'
                  }}
               />
            </div>
            
            {/* Right side glow emanating from divider */}
            <div className="right-light-beam absolute top-0 bottom-0 left-0 w-64 h-full pointer-events-none">
               <motion.div
                  initial={{ opacity: 0.3, width: '128px' }}
                  animate={{ 
                    opacity: isLeftHovered ? 0 : (isRightHovered ? 0.6 : [0.3, 0.5]),
                    width: isLeftHovered ? '128px' : (isRightHovered ? '384px' : '256px')
                  }}
                  transition={{
                     duration: (isLeftHovered || isRightHovered) ? 0.3 : 4,
                     ease: "easeInOut",
                     repeat: (isLeftHovered || isRightHovered) ? 0 : Infinity,
                     repeatType: "reverse"
                  }}
                  className="absolute top-0 bottom-0 left-0 h-full bg-gradient-to-r from-orange-400/40 via-orange-500/20 via-orange-600/10 to-transparent pointer-events-none"
                  style={{
                    maskImage: 'linear-gradient(to bottom, transparent 0%, white 15%, white 85%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 15%, white 85%, transparent 100%)'
                  }}
               />
               <motion.div
                  initial={{ opacity: 0.2, width: '96px' }}
                  animate={{ 
                    opacity: isLeftHovered ? 0 : (isRightHovered ? 0.4 : [0.2, 0.35]),
                    width: isLeftHovered ? '96px' : (isRightHovered ? '288px' : '192px')
                  }}
                  transition={{
                     duration: (isLeftHovered || isRightHovered) ? 0.3 : 5,
                     ease: "easeInOut",
                     repeat: (isLeftHovered || isRightHovered) ? 0 : Infinity,
                     repeatType: "reverse"
                  }}
                  className="absolute top-0 bottom-0 left-0 h-full bg-gradient-to-r from-orange-300/30 via-orange-400/15 to-transparent blur-sm pointer-events-none"
                  style={{
                    maskImage: 'linear-gradient(to bottom, transparent 0%, white 20%, white 80%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 20%, white 80%, transparent 100%)'
                  }}
               />
            </div>
            
            {/* Center bright beam - the actual light source */}
            <motion.div
               initial={{ opacity: 0.4 }}
               animate={{ opacity: 0.8 }}
               transition={{
                  duration: 4,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "reverse",
               }}
               className="absolute top-0 bottom-0 left-1/2 w-1 h-full -translate-x-1/2 bg-gradient-to-b from-transparent via-white/60 via-blue-200/40 via-orange-200/40 via-white/60 to-transparent pointer-events-none"
               style={{
                 maskImage: 'linear-gradient(to bottom, transparent 0%, white 10%, white 90%, transparent 100%)',
                 WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 10%, white 90%, transparent 100%)'
               }}
            />
            
            {/* Additional soft center glow */}
            <motion.div
               initial={{ opacity: 0.2 }}
               animate={{ opacity: 0.4 }}
               transition={{
                  duration: 5,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "reverse",
               }}
               className="absolute top-0 bottom-0 left-1/2 w-8 h-full -translate-x-1/2 bg-gradient-to-b from-transparent via-white/20 via-blue-300/15 via-orange-300/15 via-white/20 to-transparent blur-md pointer-events-none"
               style={{
                 maskImage: 'linear-gradient(to bottom, transparent 0%, white 15%, white 85%, transparent 100%)',
                 WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 15%, white 85%, transparent 100%)'
               }}
            />
          </div>

          {/* Right Side - PRASAD/PHOTOGRAPHY + Earth Horizon */}
          <div className="right-side flex-1 flex items-center justify-start pl-8 relative">
            {/* Oval-shaped hover area - right half only */}
            <div 
              className="absolute cursor-pointer"
              style={{
                left: '0%',
                right: '15%',
                top: '32%',
                bottom: '32%',
                borderRadius: '0 50% 50% 0',
                clipPath: 'ellipse(70% 36% at 65% 50%)'
              }}
              onMouseEnter={handleRightHover}
              onMouseLeave={handleRightLeave}
              onClick={handlePhotoClick}
            />
            {/* Text */}
            <div className="text-left relative z-10 pointer-events-none">
              <p className={`text-sm sm:text-base md:text-lg text-white/70 mb-8 tracking-wider transition-all duration-300 ${
                hideLandingText ? 'opacity-0' : 
                isRightHovered ? 'opacity-100' : 'opacity-0'
              }`}>EXPLORE MY</p>
              <div className="flex flex-col items-start">
                <div 
                  className="relative h-[1.1em] mb-8"
                >
                  <div className="relative w-[20rem] h-[1.1em]">
                    <h1 
                      className={`prasad-text text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider font-sans absolute top-0 left-0 transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' :
                        isLeftHovered ? 'opacity-0' :
                        isRightHovered ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
                      }`}
                    >
                      PRASAD
                    </h1>
                    <h1 
                      className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-orange-200 tracking-wider font-sans absolute top-0 left-0 whitespace-nowrap transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' :
                        isRightHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                      }`}
                    >
                      PHOTOGRAPHY
                    </h1>
                  </div>
                </div>
                <div className="relative h-[1.5em] mt-8">
                  <p className={`text-xs sm:text-sm text-white/60 tracking-widest transition-all duration-300 absolute top-0 left-0 ${
                    hideLandingText ? 'opacity-0' : 
                    isLeftHovered ? 'opacity-0' : 'opacity-100'
                  }`}>PORTFOLIO</p>
                </div>
              </div>
            </div>
            {/* Background removed to eliminate visible box */}
            {/* <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-radial from-teal-800/30 to-transparent opacity-50 z-0"></div>
            </div> */}
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
