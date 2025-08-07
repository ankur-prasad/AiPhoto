"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import NavigationDivider, { NavigationDividerRef } from './NavigationDivider';

interface LandingPageProps {
  onEnterGlobe: () => void;
  isTransitioning: boolean;
  onAIClick?: () => void;
  shouldReverseDivider?: boolean;
  lastClickedSide?: 'left' | 'right' | null;
  hideLandingText?: boolean;
  currentView?: 'landing' | 'selection' | 'gallery' | 'globe' | 'ai' | 'ai-selection' | 'interactive-map';
  isNavOpen: boolean;
  onNavToggle: () => void;
  onGoHome: () => void;
  onGoPhotography: () => void;
  onGoAI: () => void;
  onGoTheoryOfEverything: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ 
  onEnterGlobe, 
  isTransitioning,
  onAIClick = () => {}, // Default empty function if not provided
  shouldReverseDivider = false,
  lastClickedSide = null,
  hideLandingText = false,
  currentView = 'landing',
  isNavOpen,
  onNavToggle,
  onGoHome,
  onGoPhotography,
  onGoAI,
  onGoTheoryOfEverything
}) => {
  const [isRightHovered, setIsRightHovered] = useState(false);
  const [isLeftHovered, setIsLeftHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const navigationDividerRef = useRef<NavigationDividerRef>(null);
  
  // Add state to track if a side has been clicked
  const [rightClicked, setRightClicked] = useState(false);
  const [leftClicked, setLeftClicked] = useState(false);
  
  // Tutorial states
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialFading, setTutorialFading] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [windowWidth, setWindowWidth] = useState(0);
  const tutorialTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastMouseMoveRef = useRef<number>(Date.now());
  
  // Handle client-side only state
  useEffect(() => {
    setIsMounted(true);
    // Start tutorial timer when component mounts
    startTutorialTimer();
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
      
      // If tutorial is showing and user moves mouse, hide it
      if (showTutorial) {
        hideTutorial();
      }
      
      // If no interaction is happening, restart tutorial timer
      if (!isNavOpen && !rightClicked && !leftClicked && !showTutorial && !tutorialFading) {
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
  }, [isNavOpen, rightClicked, leftClicked, showTutorial, tutorialFading, hideTutorial]);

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
    if (shouldReverseDivider && navigationDividerRef.current && lastClickedSide) {
      reverseDividerAnimation(lastClickedSide);
    }
  }, [shouldReverseDivider, lastClickedSide]);

  // Navigation animation with black glow - when nav opens
  useEffect(() => {
    if (!navigationDividerRef.current) return;
    
    // Hide tutorial when navigation opens
    if (isNavOpen && showTutorial) {
      hideTutorial();
    }
    
    const dividerRef = navigationDividerRef.current.getDividerRef();
    const navGlowRef = navigationDividerRef.current.getNavGlowRef();
    const navButtonRef = navigationDividerRef.current.getNavButtonRef();

    if (!dividerRef || !navGlowRef || !navButtonRef) return;

    if (isNavOpen) {
      // Original black glow animation - glow appears in divider, then divider expands
      const tl = gsap.timeline();
      
      // Step 1: Show black glow at nav button position
      tl.to(navGlowRef, {
        opacity: 1,
        duration: 0.3,
        ease: 'power2.out'
      })
      
      // Step 2: Expand black glow vertically first (like drawing in the divider)
      .to(navGlowRef, {
        height: '100vh',
        duration: 0.6,
        ease: 'power2.inOut'
      }, 0.1)
      
      // Step 3: After glow is drawn, expand divider width
      .to(dividerRef, {
        width: '100vw',
        duration: 0.8,
        ease: 'power2.inOut'
      }, 0.7);
      
    } else {
      // Closing animation - reverse the sequence
      const tl = gsap.timeline();
      
      // Step 1: Shrink divider width first
      tl.to(dividerRef, {
        width: '8px',
        duration: 0.6,
        ease: 'power2.inOut'
      })
      
      // Step 2: Shrink black glow height back to nav button
      .to(navGlowRef, {
        height: '20px',
        duration: 0.4,
        ease: 'power2.in'
      }, 0.2)
      
      // Step 3: Finally fade out glow
      .to(navGlowRef, {
        opacity: 0,
        duration: 0.2,
        ease: 'power2.in'
      }, 0.6);
    }
  }, [isNavOpen, showTutorial, hideTutorial]);

  const handleLeftHover = () => {
    if (!isTransitioning && !rightClicked && !leftClicked && !isNavOpen) {
      setIsLeftHovered(true);
      // Hide tutorial when user starts interacting
      if (showTutorial) {
        hideTutorial();
      }
    }
  };

  const handleLeftLeave = () => {
    if (!isTransitioning && !rightClicked && !leftClicked && !isNavOpen) {
      setIsLeftHovered(false);
    }
  };

  const handleRightHover = () => {
    if (!isTransitioning && !rightClicked && !leftClicked && !isNavOpen) {
      setIsRightHovered(true);
      // Hide tutorial when user starts interacting
      if (showTutorial) {
        hideTutorial();
      }
    }
  };

  const handleRightLeave = () => {
    if (!isTransitioning && !rightClicked && !leftClicked && !isNavOpen) {
      setIsRightHovered(false);
    }
  };

  // Restore original divider slide animations
  const animateDividerForPhotoClick = () => {
    if (!navigationDividerRef.current) return;
    
    const dividerRef = navigationDividerRef.current.getDividerRef();
    if (!dividerRef) return;

    // Create a timeline for synchronized animations
    const tl = gsap.timeline({
      onComplete: () => {
        // Stop the pulsing animation after transition completes
        if (dividerRef) {
          dividerRef.style.animation = 'none';
          dividerRef.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.4)'; // Static glow effect
        }
      }
    });
    
    // Switch to enhanced glow during animation
    dividerRef.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
    
    // Move divider from center to left edge and keep it visible - no bounce
    tl.to(dividerRef, {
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
  };
  
  const animateDividerForAIClick = () => {
    if (!navigationDividerRef.current) return;
    
    const dividerRef = navigationDividerRef.current.getDividerRef();
    if (!dividerRef) return;

    // Create a timeline for synchronized animations
    const tl = gsap.timeline({
      onComplete: () => {
        // Stop the pulsing animation after transition completes
        if (dividerRef) {
          dividerRef.style.animation = 'none';
          dividerRef.style.boxShadow = '0 0 8px rgba(255, 255, 255, 0.4)'; // Static glow effect
        }
      }
    });
    
    // Switch to enhanced glow during animation
    dividerRef.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
    
    // Move the divider from center to right edge and keep it visible - no bounce
    tl.to(dividerRef, {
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
  };

  // Reverse animation function - restore original functionality
  const reverseDividerAnimation = (side: 'left' | 'right') => {
    if (!navigationDividerRef.current) return;
    
    const dividerRef = navigationDividerRef.current.getDividerRef();
    if (!dividerRef) return;

    // Kill any existing animations first
    gsap.killTweensOf(dividerRef);
    gsap.killTweensOf('.left-side');
    gsap.killTweensOf('.right-side');
    
    // Ensure divider is visible and has enhanced glow during reverse animation
    dividerRef.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
    dividerRef.style.opacity = '1';
    dividerRef.style.visibility = 'visible';
    
    const tl = gsap.timeline({
      onComplete: () => {
        // Reset all states after reverse animation completes
        setRightClicked(false);
        setLeftClicked(false);
        setIsRightHovered(false);
        setIsLeftHovered(false);
        
        // Restore original pulsing animation and center position
        if (dividerRef) {
          dividerRef.style.animation = 'dividerGlow 3s infinite ease-in-out';
          gsap.set(dividerRef, {
            left: '50%',
            transform: 'translateX(-50%)',
            opacity: 1,
            visibility: 'visible'
          });
        }
        
        // Ensure both sides are properly reset
        gsap.set('.left-side', { x: '0%', opacity: 1, width: '50%', paddingRight: '' });
        gsap.set('.right-side', { x: '0%', opacity: 1, width: '50%', paddingLeft: '' });
      }
    });
    
    // Animate the divider back to center (match forward animation timing)
    tl.to(dividerRef, {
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
        width: '50%',
        paddingRight: '',
        duration: 1,
        ease: 'power2.inOut'
      }, 0); // Start at the same time as the divider
      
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
      }, 0); // Start at the same time as the divider
      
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

  const handlePhotoClick = () => {
    if (!isTransitioning && !rightClicked && !leftClicked && !isNavOpen) {
      // When clicked, ensure PHOTOGRAPHY text is shown and stays that way
      setIsRightHovered(true);
      setRightClicked(true); // Mark as clicked to prevent hover state changes
      
      // Make sure the divider has the pulsing animation before we start the transition
      if (navigationDividerRef.current) {
        const dividerRef = navigationDividerRef.current.getDividerRef();
        if (dividerRef) {
          dividerRef.style.animation = 'dividerGlow 3s infinite ease-in-out';
        }
      }
      
      animateDividerForPhotoClick();
      // Trigger the parent callback
      onEnterGlobe();
    }
  };

  const handleAIClick = () => {
    if (!isTransitioning && !rightClicked && !leftClicked && !isNavOpen) {
      // When clicked, ensure AI text is shown and stays that way
      setIsLeftHovered(true);
      setLeftClicked(true); // Mark as clicked to prevent hover state changes
      
      // Make sure the divider has the pulsing animation before we start the transition
      if (navigationDividerRef.current) {
        const dividerRef = navigationDividerRef.current.getDividerRef();
        if (dividerRef) {
          dividerRef.style.animation = 'dividerGlow 3s infinite ease-in-out';
        }
      }
      
      animateDividerForAIClick();
      // Trigger the callback
      onAIClick();
    }
  };

  return (
    <div className={`relative h-full flex ${isTransitioning ? 'opacity-0' : 'opacity-100'} transition-opacity duration-1000`}>
      {/* Tutorial tooltip */}
      {showTutorial && isMounted && !isNavOpen && !rightClicked && !leftClicked && (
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
            {/* Hover area - expanded to cover text areas */}
            <div 
              className="absolute inset-0 cursor-pointer"
              style={{ top: '15%', bottom: '15%' }}
              onMouseEnter={handleLeftHover}
              onMouseLeave={handleLeftLeave}
              onClick={handleAIClick}
            />
            <div className="text-right pointer-events-none">
              <div className="relative h-[1.5em] mb-8">
                <p className={`text-sm sm:text-base md:text-lg text-white/70 tracking-wider transition-all duration-300 absolute top-0 right-0 ${
                  hideLandingText ? 'opacity-0' :
                  isNavOpen ? 'opacity-0' :
                  isLeftHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                } ${isNavOpen ? 'blur-sm z-10' : 'z-20'}`}>EXPLORE MY</p>
              </div>
              <div className="flex flex-col items-end">
                <div 
                  className="relative h-[1.1em] mb-8"
                >
                  <div className="relative w-[8rem] h-[1.1em]">
                    <h1 
                      className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider font-sans absolute top-0 right-0 transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' : 
                        isRightHovered ? 'opacity-0' :
                        isLeftHovered ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
                      } ${isNavOpen ? 'blur-sm opacity-30 z-10' : 'z-20'}`}
                    >
                      ANKUR
                    </h1>
                    <h1 
                      className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider font-sans absolute top-0 right-0 transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' :
                        isNavOpen ? 'opacity-0' :
                        isLeftHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                      } ${isNavOpen ? 'blur-sm z-10' : 'z-20'}`}
                    >
                      AI
                    </h1>
                  </div>
                </div>
                <div className="relative h-[1.5em] mt-8">
                  <p className={`text-xs sm:text-sm text-white/50 tracking-widest transition-all duration-300 absolute top-0 right-0 whitespace-nowrap ${
                    hideLandingText ? 'opacity-0' : 
                    isNavOpen ? 'opacity-0' :
                    isRightHovered ? 'opacity-0' : 'opacity-100'
                  } ${isNavOpen ? 'blur-sm z-10' : 'z-20'}`}>WEBSITE</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Divider Component */}
          <NavigationDivider
            ref={navigationDividerRef}
            isNavOpen={isNavOpen}
            onToggle={onNavToggle}
            onGoHome={onGoHome}
            onGoPhotography={onGoPhotography}
            onGoAI={onGoAI}
            onGoTheoryOfEverything={onGoTheoryOfEverything}
            hideLandingText={hideLandingText}
            isLeftHovered={isLeftHovered}
            isRightHovered={isRightHovered}
          />

          {/* Right Side - PRASAD/PHOTOGRAPHY + Earth Horizon */}
          <div className="right-side flex-1 flex items-center justify-start pl-8 relative">
            {/* Hover area - expanded to cover text areas */}
            <div 
              className="absolute inset-0 cursor-pointer"
              style={{ top: '15%', bottom: '15%' }}
              onMouseEnter={handleRightHover}
              onMouseLeave={handleRightLeave}
              onClick={handlePhotoClick}
            />
            {/* Text */}
            <div className="text-left relative z-10 pointer-events-none">
              <p className={`text-sm sm:text-base md:text-lg text-white/70 mb-8 tracking-wider transition-all duration-300 ${
                hideLandingText ? 'opacity-0' : 
                isNavOpen ? 'opacity-0' :
                isRightHovered ? 'opacity-100' : 'opacity-0'
              } ${isNavOpen ? 'blur-sm z-10' : 'z-20'}`}>EXPLORE MY</p>
              <div className="flex flex-col items-start">
                <div 
                  className="relative h-[1.1em] mb-8"
                >
                  <div className="relative w-[20rem] h-[1.1em]">
                    <h1 
                      className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider font-sans absolute top-0 left-0 transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' :
                        isLeftHovered ? 'opacity-0' :
                        isRightHovered ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
                      } ${isNavOpen ? 'blur-sm opacity-30 z-10' : 'z-20'}`}
                    >
                      PRASAD
                    </h1>
                    <h1 
                      className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider font-sans absolute top-0 left-0 whitespace-nowrap transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' :
                        isNavOpen ? 'opacity-0' :
                        isRightHovered ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                      } ${isNavOpen ? 'blur-sm z-10' : 'z-20'}`}
                    >
                      PHOTOGRAPHY
                    </h1>
                  </div>
                </div>
                <div className="relative h-[1.5em] mt-8">
                  <p className={`text-xs sm:text-sm text-white/50 tracking-widest transition-all duration-300 absolute top-0 left-0 ${
                    hideLandingText ? 'opacity-0' : 
                    isNavOpen ? 'opacity-0' :
                    isLeftHovered ? 'opacity-0' : 'opacity-100'
                  } ${isNavOpen ? 'blur-sm z-10' : 'z-20'}`}>PORTFOLIO</p>
                </div>
              </div>
            </div>
            {/* Gradient background instead of globe */}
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
