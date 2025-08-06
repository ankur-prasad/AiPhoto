"use client";

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Menu, X } from 'lucide-react';

interface LandingPageProps {
  onEnterGlobe: () => void;
  isTransitioning: boolean;
  onAIClick?: () => void;
  shouldReverseDivider?: boolean;
  lastClickedSide?: 'left' | 'right' | null;
  onNavClick?: () => void;
  hideLandingText?: boolean;
  currentView?: 'landing' | 'selection' | 'gallery' | 'globe' | 'ai';
  onGoHome?: () => void;
  onGoPhotography?: () => void;
  onGoAI?: () => void;
  onGoTheoryOfEverything?: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ 
  onEnterGlobe, 
  isTransitioning,
  onAIClick = () => {}, // Default empty function if not provided
  shouldReverseDivider = false,
  lastClickedSide = null,
  onNavClick = () => {},
  hideLandingText = false,
  currentView = 'landing',
  onGoHome = () => {},
  onGoPhotography = () => {},
  onGoAI = () => {},
  onGoTheoryOfEverything = () => {}
}) => {
  const [isRightHovered, setIsRightHovered] = useState(false);
  const [isLeftHovered, setIsLeftHovered] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const dividerRef = useRef<HTMLDivElement>(null);
  const globeContainerRef = useRef<HTMLDivElement>(null);
  const navButtonRef = useRef<HTMLButtonElement>(null);
  const navGlowRef = useRef<HTMLDivElement>(null);
  
  // Add state to track if a side has been clicked
  const [rightClicked, setRightClicked] = useState(false);
  const [leftClicked, setLeftClicked] = useState(false);
  
  // Handle client-side only state
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Reset hover states when hideLandingText changes to prevent interference
  useEffect(() => {
    if (hideLandingText === false) {
      // When text is being shown again, reset hover states to ensure clean display
      setIsLeftHovered(false);
      setIsRightHovered(false);
    }
  }, [hideLandingText]);

  // Nav button animation
  const handleNavClick = () => {
    console.log('🚀 NAV CLICK DETECTED! currentView:', currentView, 'isNavOpen:', isNavOpen);
    if (!dividerRef.current || !navButtonRef.current || !navGlowRef.current) {
      console.log('❌ Missing refs - divider:', !!dividerRef.current, 'navButton:', !!navButtonRef.current, 'navGlow:', !!navGlowRef.current);
      return;
    }
    
    setIsNavOpen(!isNavOpen);
    
    if (!isNavOpen) {
      // Opening animation
      const tl = gsap.timeline();
      
      // Determine expansion direction based on current view
      const shouldExpandLeft = currentView === 'ai';
      console.log('✅ Opening nav - currentView:', currentView, 'shouldExpandLeft:', shouldExpandLeft);
      
      // Rotate the nav button 90 degrees
      tl.to(navButtonRef.current, {
        rotation: 90,
        duration: 0.3,
        ease: 'power2.inOut'
      });
      
      // Create black glow that spreads from nav button position
      tl.to(navGlowRef.current, {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
      }, 0.1);
      
      // Animate the glow spreading up and down to fill entire screen
      tl.fromTo(navGlowRef.current, 
        { 
          height: '20px',
          top: '48px'
        },
        {
          height: '100%',
          top: '0%',
          duration: 0.8,
          ease: 'power2.out'
        }, 0.2);
      
      // After glow animation, expand divider to full screen
      if (shouldExpandLeft) {
        // For AI page: position at right edge then expand left
        tl.set(dividerRef.current, {
          left: '100%',
          x: '-4px',
          width: '8px'
        }, 1.2)
        .to(dividerRef.current, {
          width: '100vw',
          x: '-100vw',
          duration: 0.6,
          ease: 'power2.inOut'
        }, 1.3);
      } else {
        // For other views: expand from center
        tl.to(dividerRef.current, {
          width: '100vw',
          duration: 0.6,
          ease: 'power2.inOut'
        }, 1.2);
      }
      
      // After divider opens, animate the black glow to bottom of screen
      tl.to(navGlowRef.current, {
        height: '20px',
        top: 'calc(100% - 20px)', // Position at very bottom of screen
        transform: 'translateX(-50%) translateY(0%)',
        duration: 0.8,
        ease: 'power2.inOut'
      }, 2.0);
      
    } else {
      // Closing animation sequence
      const tl = gsap.timeline();
      const shouldExpandLeft = currentView === 'ai';
      
      // Step 1: Expand black glow from bottom to fill screen (like opening but in reverse)
      tl.fromTo(navGlowRef.current,
        {
          height: '20px',
          top: '100%',
          transform: 'translateX(-50%) translateY(-100%)'
        },
        {
          height: '100%',
          top: '0%',
          transform: 'translateX(-50%) translateY(0%)',
          duration: 0.8,
          ease: 'power2.out'
        }, 0);
      
      // Step 2: Close nav button and shrink divider
      tl.to(navButtonRef.current, {
        rotation: 0,
        duration: 0.3,
        ease: 'power2.inOut'
      }, 0.8);
      
      // Step 3: Shrink divider back to original size and position
      if (shouldExpandLeft) {
        // For AI page: reverse the opening animation exactly
        // Shrink width and move back to right edge (reverse of opening)
        tl.to(dividerRef.current, {
          width: '8px',
          x: '-4px', // Back to right edge position where it started
          duration: 0.6,
          ease: 'power2.inOut'
        }, 0.8);
      } else {
        // For other views: just shrink width (already centered)
        tl.to(dividerRef.current, {
          width: '8px',
          duration: 0.6,
          ease: 'power2.inOut'
        }, 0.8);
      }
      
      // Step 4: Shrink black glow back to nav button and fade away
      tl.to(navGlowRef.current, {
        height: '20px',
        top: '48px',
        transform: 'translateX(-50%) translateY(0%)',
        duration: 0.6,
        ease: 'power2.in'
      }, 1.4);
      
      // Step 5: Finally fade out glow at nav button
      tl.to(navGlowRef.current, {
        opacity: 0,
        duration: 0.3,
        ease: 'power2.in'
      }, 2.0);
    }
    
    onNavClick();
  };

  // Reverse animation function
  const reverseDividerAnimation = (side: 'left' | 'right') => {
    if (!dividerRef.current) return;
    
    // Kill any existing animations first
    gsap.killTweensOf(dividerRef.current);
    gsap.killTweensOf('.left-side');
    gsap.killTweensOf('.right-side');
    
    // Ensure divider is visible and has enhanced glow during reverse animation
    dividerRef.current.style.animation = 'enhancedDividerGlow 1.5s infinite ease-in-out';
    dividerRef.current.style.opacity = '1';
    dividerRef.current.style.visibility = 'visible';
    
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
        width: '50%',
        paddingRight: '',
        duration: 1, // Match forward animation duration
        ease: 'power2.inOut' // Same easing as divider
      }, 0); // Start at the same time as divider
      
      // Right side (visited) fades in when divider is almost centered
      tl.to('.right-side', {
        opacity: 1,
        width: '50%',
        paddingLeft: '',
        duration: 0.6,
        ease: 'power2.out'
      }, 0.7); // Start when divider is almost centered (adjusted for 1s duration)
      
    } else {
      // Coming back from AI - right side slides in WITH the divider movement
      tl.to('.right-side', {
        x: '0%',
        opacity: 1,
        width: '50%',
        paddingLeft: '',
        duration: 1, // Match forward animation duration
        ease: 'power2.inOut' // Same easing as divider
      }, 0); // Start at the same time as divider
      
      // Left side (visited) fades in when divider is almost centered
      tl.to('.left-side', {
        opacity: 1,
        width: '50%',
        paddingRight: '',
        duration: 0.6,
        ease: 'power2.out'
      }, 0.7); // Start when divider is almost centered (adjusted for 1s duration)
    }
  };

  // Handle reverse divider animation
  useEffect(() => {
    if (shouldReverseDivider && lastClickedSide && dividerRef.current) {
      // Small delay to ensure landing page is fully rendered
      const animationDelay = setTimeout(() => {
        // Kill any existing animations to prevent conflicts
        gsap.killTweensOf(dividerRef.current);
        gsap.killTweensOf('.left-side');
        gsap.killTweensOf('.right-side');
        
        // Reset divider animation state
        if (dividerRef.current) {
          dividerRef.current.style.animation = 'none';
          dividerRef.current.style.opacity = '1';
          dividerRef.current.style.visibility = 'visible';
        }
        
        // Start with NO text visible and set initial positions for reverse animation
        if (lastClickedSide === 'right') {
          // Coming back from photography
          gsap.set(dividerRef.current, {
            left: '0%',
            transform: 'translateX(0%)',
            opacity: 1
          });
          // Set left side to come from off-screen left (reverse of going left)
          gsap.set('.left-side', { x: '-100%', opacity: 0 });
          // Right side starts invisible but in position
          gsap.set('.right-side', { x: '0%', opacity: 0 });
        } else {
          // Coming back from AI
          gsap.set(dividerRef.current, {
            left: '100%',
            transform: 'translateX(-100%)',
            opacity: 1
          });
          // Set right side to come from off-screen right (reverse of going right)
          gsap.set('.right-side', { x: '100%', opacity: 0 });
          // Left side starts invisible but in position
          gsap.set('.left-side', { x: '0%', opacity: 0 });
        }
        
        // Start the reverse animation immediately
        reverseDividerAnimation(lastClickedSide);
      }, 50); // Small delay to ensure DOM is ready
      
      return () => clearTimeout(animationDelay);
    }
  }, [shouldReverseDivider, lastClickedSide]);
  
  // Cleanup effect to prevent animation conflicts
  useEffect(() => {
    return () => {
      // Kill all animations on unmount
      if (dividerRef.current) {
        gsap.killTweensOf(dividerRef.current);
        gsap.killTweensOf('.left-side');
        gsap.killTweensOf('.right-side');
      }
    };
  }, []);
  
  // Reset animations when not in reverse mode
  useEffect(() => {
    if (!shouldReverseDivider && dividerRef.current) {
      // Ensure divider is properly reset when not reversing
      dividerRef.current.style.opacity = '1';
      dividerRef.current.style.visibility = 'visible';
    }
  }, [shouldReverseDivider]);
  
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
                <p className={`text-lg text-white/70 tracking-wider transition-all duration-300 absolute top-0 right-0 ${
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
                      className={`text-7xl font-bold text-white tracking-wider font-sans absolute top-0 right-0 transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' : 
                        isRightHovered ? 'opacity-0' :
                        isLeftHovered ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
                      } ${isNavOpen ? 'blur-sm opacity-30 z-10' : 'z-20'}`}
                    >
                      ANKUR
                    </h1>
                    <h1 
                      className={`text-7xl font-bold text-white tracking-wider font-sans absolute top-0 right-0 transition-all duration-300 ${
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
                  <p className={`text-sm text-white/50 tracking-widest transition-all duration-300 absolute top-0 right-0 whitespace-nowrap ${
                    hideLandingText ? 'opacity-0' : 
                    isNavOpen ? 'opacity-0' :
                    isRightHovered ? 'opacity-0' : 'opacity-100'
                  } ${isNavOpen ? 'blur-sm z-10' : 'z-20'}`}>WEBSITE</p>
                </div>
              </div>
            </div>
          </div>

          {/* Center Divider - Translucent Glass Effect */}
          <div 
            ref={dividerRef}
            className={`bg-gradient-to-b from-transparent via-white/30 to-transparent backdrop-blur-sm absolute left-1/2 -translate-x-1/2 top-0 bottom-0 divider-glow transition-opacity ${
              isNavOpen ? 'z-50' : 'z-20'
            }`}
            style={{ 
              width: '8px',
              willChange: 'width',
              opacity: 1,
              animation: 'dividerGlow 3s infinite ease-in-out'
            }}
          >
            <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
            
            {/* Hi I'm text centered on divider */}
            <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 text-center transition-all duration-500 ${
              hideLandingText ? 'opacity-0' : 
              (isLeftHovered || isRightHovered) ? 'opacity-0' : 'opacity-100'
            } ${isNavOpen ? 'blur-sm opacity-50 z-0' : 'z-15'}`}
            style={{ marginTop: '-80px' }}
            >
              <p className="text-3xl text-white/70 tracking-wider whitespace-nowrap">DISCOVER</p>
            </div>
            
            {/* Nav button glow effect */}
            <div 
              ref={navGlowRef}
              className="absolute left-1/2 transform -translate-x-1/2 opacity-0 pointer-events-none"
              style={{
                width: '8px',
                height: '20px',
                top: '48px',
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.4), rgba(0,0,0,0.8))',
                boxShadow: '0 0 20px rgba(0,0,0,0.8), inset 0 0 10px rgba(0,0,0,0.6)'
              }}
            />
            
            {/* Nav button */}
            <button
              ref={navButtonRef}
              onClick={handleNavClick}
              className={`absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-12 w-12 h-12 flex items-center justify-center hover:scale-110 transition-all duration-300 cursor-pointer ${
                isNavOpen ? 'z-60' : 'z-30'
              }`}
              aria-label="Navigation Menu"
            >
              {/* Menu icon - visible when closed */}
              <Menu 
                size={24} 
                className={`text-white absolute transition-all duration-300 ${
                  isNavOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
                }`} 
                strokeWidth={1.5} 
              />
              {/* X icon - visible when open */}
              <X 
                size={24} 
                className={`text-white absolute transition-all duration-300 ${
                  isNavOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-0'
                }`} 
                strokeWidth={1.5} 
              />
            </button>
            
            {/* Navigation options - visible when nav is open */}
            {isNavOpen && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="flex flex-col space-y-6 text-white opacity-0 animate-fade-in pointer-events-auto" style={{ animationDelay: '1.8s', animationFillMode: 'forwards' }}>
                  <button
                    onClick={() => {
                      if (isNavOpen) {
                        // Just close the nav and navigate immediately 
                        setIsNavOpen(false);
                        setTimeout(() => onGoHome(), 50);
                      }
                    }}
                    className="px-8 py-4 text-xl font-semibold bg-white text-black hover:bg-white/90 rounded-lg transition-all duration-300 border border-white hover:scale-105"
                  >
                    🏠 Home
                  </button>
                  
                  <button
                    onClick={() => {
                      if (isNavOpen) {
                        // Just close the nav and navigate immediately
                        setIsNavOpen(false);
                        setTimeout(() => onGoPhotography(), 50);
                      }
                    }}
                    className="px-8 py-4 text-xl font-semibold bg-white text-black hover:bg-white/90 rounded-lg transition-all duration-300 border border-white hover:scale-105"
                  >
                    📸 Photography
                  </button>
                  
                  <button
                    onClick={() => {
                      if (isNavOpen) {
                        // Just close the nav and navigate immediately
                        setIsNavOpen(false);
                        setTimeout(() => onGoAI(), 50);
                      }
                    }}
                    className="px-8 py-4 text-xl font-semibold bg-white text-black hover:bg-white/90 rounded-lg transition-all duration-300 border border-white hover:scale-105"
                  >
                    🤖 AI Projects
                  </button>
                  
                  <button
                    onClick={() => {
                      if (isNavOpen) {
                        // Just close the nav and navigate immediately
                        setIsNavOpen(false);
                        setTimeout(() => onGoTheoryOfEverything(), 50);
                      }
                    }}
                    className="px-8 py-4 text-xl font-semibold bg-white text-black hover:bg-white/90 rounded-lg transition-all duration-300 border border-white hover:scale-105"
                  >
                    🌌 Theory of Everything
                  </button>
                </div>
              </div>
            )}
          </div>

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
              <p className={`text-lg text-white/70 mb-8 tracking-wider transition-all duration-300 ${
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
                      className={`text-7xl font-bold text-white tracking-wider font-sans absolute top-0 left-0 transition-all duration-300 ${
                        hideLandingText ? 'opacity-0' :
                        isLeftHovered ? 'opacity-0' :
                        isRightHovered ? 'opacity-0 transform -translate-y-4' : 'opacity-100 transform translate-y-0'
                      } ${isNavOpen ? 'blur-sm opacity-30 z-10' : 'z-20'}`}
                    >
                      PRASAD
                    </h1>
                    <h1 
                      className={`text-7xl font-bold text-white tracking-wider font-sans absolute top-0 left-0 whitespace-nowrap transition-all duration-300 ${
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
                  <p className={`text-sm text-white/50 tracking-widest transition-all duration-300 absolute top-0 left-0 ${
                    hideLandingText ? 'opacity-0' : 
                    isNavOpen ? 'opacity-0' :
                    isLeftHovered ? 'opacity-0' : 'opacity-100'
                  } ${isNavOpen ? 'blur-sm z-10' : 'z-20'}`}>PORTFOLIO</p>
                </div>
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