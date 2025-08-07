import React, { useState, useEffect, useRef } from 'react';
import LandingPage from './LandingPage';
import ViewSelection from './ViewSelection';
import GalleryView from './GalleryView';
import LoadingExperience from './LoadingExperience';
import dynamic from 'next/dynamic';
import { Location } from '@/data/types';
import { locations } from '@/data/locations';
import InteractiveKnowledgeMap from './InteractiveKnowledgeMap';
import AISelectionPage from './AISelectionPage';
import AnimatedBorder from './AnimatedBorder';

// Dynamically import GlobeView to avoid SSR issues with Three.js
const GlobeView = dynamic(() => import('./GlobeView'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full w-full">
      <div className="text-white text-xl">Loading globe...</div>
    </div>
  )
});

const PhotographyPortfolio: React.FC = () => {
  const [showLoading, setShowLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'landing' | 'selection' | 'gallery' | 'globe' | 'ai' | 'ai-selection' | 'interactive-map'>('landing');
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showBorder, setShowBorder] = useState(false);
  const [borderStartSide, setBorderStartSide] = useState<'left' | 'right'>('right');
  const [borderReverse, setBorderReverse] = useState(false);
  const [shouldReverseDivider, setShouldReverseDivider] = useState(false);
  const [lastClickedSide, setLastClickedSide] = useState<'left' | 'right' | null>(null);
  const [hideLandingText, setHideLandingText] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  
  // Timeout management to prevent conflicts
  const timeoutsRef = useRef<NodeJS.Timeout[]>([]);
  
  // Helper function to clear all timeouts
  const clearAllTimeouts = () => {
    timeoutsRef.current.forEach(timeout => clearTimeout(timeout));
    timeoutsRef.current = [];
  };
  
  // Helper function to add managed timeout
  const addTimeout = (callback: () => void, delay: number) => {
    const timeout = setTimeout(() => {
      callback();
      // Remove this timeout from the array when it executes
      timeoutsRef.current = timeoutsRef.current.filter(t => t !== timeout);
    }, delay);
    timeoutsRef.current.push(timeout);
    return timeout;
  };
  
  // Complete state reset function
  const resetAllStates = () => {
    clearAllTimeouts();
    setIsTransitioning(false);
    setShowBorder(false);
    setBorderStartSide('right');
    setBorderReverse(false);
    setShouldReverseDivider(false);
    setLastClickedSide(null);
    setHideLandingText(false);
  };
  
  // Handle client-side only state
  useEffect(() => {
    setIsMounted(true);
    
    // Cleanup on unmount
    return () => {
      clearAllTimeouts();
    };
  }, []);

  // Comprehensive state management for landing page
  useEffect(() => {
    if (currentView === 'landing') {
      // Only do automatic reset if we're not in the middle of a reverse animation
      // AND all animation states are false (meaning we're truly done with all animations)
      if (!borderReverse && !shouldReverseDivider && !showBorder && !isTransitioning && lastClickedSide === null) {
        // This means we've completed all animations and should be in pristine state
        addTimeout(() => {
          setHideLandingText(false);
        }, 50);
      }
    } else {
      // When leaving landing, reset reverse states
      setShouldReverseDivider(false);
    }
  }, [currentView, borderReverse, shouldReverseDivider, showBorder, isTransitioning, lastClickedSide]);

  const handleEnterPhotography = () => {
    // Clear any existing timeouts and reset all states
    clearAllTimeouts();
    resetAllStates();
    
    // Track that right side (photography) was clicked
    setLastClickedSide('right');
    
    // Set border to start from left side
    setBorderStartSide('left');
    
    // Show the border after the divider animation completes
    addTimeout(() => {
      setShowBorder(true);
      // Hide landing page text when border animation starts
      setHideLandingText(true);
    }, 1300);
    
    // After the border animation completes, then transition to the next view
    addTimeout(() => {
      setIsTransitioning(true);
      
      // Short delay to start the fade-out
      addTimeout(() => {
        setCurrentView('selection');
        setIsTransitioning(false);
      }, 500);
    }, 2500); // Wait for border animation to complete before transitioning
  };
  
  const handleEnterAI = () => {
    // Clear any existing timeouts and reset all states
    clearAllTimeouts();
    resetAllStates();
    
    // Track that left side (AI) was clicked
    setLastClickedSide('left');
    
    // Set border to start from right side
    setBorderStartSide('right');
    
    // Show the border after the divider animation completes
    addTimeout(() => {
      setShowBorder(true);
      // Hide landing page text when border animation starts
      setHideLandingText(true);
    }, 1300);
    
    // After the border animation completes, then transition to the next view
    addTimeout(() => {
      setIsTransitioning(true);
      
      // Short delay to start the fade-out
      addTimeout(() => {
        setCurrentView('ai-selection');
        setIsTransitioning(false);
      }, 500);
    }, 2500); // Wait for border animation to complete before transitioning
  };

  const handleLocationClick = (location: Location) => {
    // Only show traveling screen for globe view, not gallery view
    if (currentView === 'globe') {
      setSelectedLocation(location);
      // Auto-close after 3 seconds in globe view
      setTimeout(() => {
        setSelectedLocation(null);
      }, 3000);
    }
    // For gallery view, don't set selectedLocation as it has its own photo viewer
  };

  const handleBackClick = () => {
    // Only trigger reverse animation when coming back from selection, AI selection, or interactive map views
    if (currentView === 'selection' || currentView === 'ai-selection' || currentView === 'interactive-map') {
      // Clear any existing timeouts from forward animations
      clearAllTimeouts();
      
      // Hide the overlay immediately
      setCurrentView('landing');
      
      // Start reverse animations immediately
      if (lastClickedSide) {
        // Start border reverse immediately
        setBorderReverse(true);
        
        // Start divider reverse 200ms after border starts
        addTimeout(() => {
          setShouldReverseDivider(true);
        }, 200);
        
        // Show landing text again DURING the reverse animation (when divider starts reversing)
        addTimeout(() => {
          setHideLandingText(false);
        }, 800); // Delay text appearance to be smooth with the reverse animation
      } else {
        // If no lastClickedSide, reset text immediately since no animation is happening
        setHideLandingText(false);
      }
      
      // Clean up after animations complete
      addTimeout(() => {
        resetAllStates();
      }, 3500);
    } else {
      // Normal back behavior for gallery/globe views
      setIsTransitioning(true);
      
      addTimeout(() => {
        if (currentView === 'gallery' || currentView === 'globe') {
          setCurrentView('selection');
        }
        
        addTimeout(() => {
          setIsTransitioning(false);
        }, 100);
      }, 1000);
    }
  };
  
  const handleSelectGallery = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentView('gallery');
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 500);
  };
  
  const handleSelectGlobe = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentView('globe');
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 500);
  };
  
  const handleSwitchView = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      // Toggle between gallery and globe views
      setCurrentView(currentView === 'gallery' ? 'globe' : 'gallery');
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 500);
  };

  // Handle nav menu toggle
  const handleNavToggle = () => {
    setIsNavOpen(!isNavOpen);
  };

  // Handle navigation menu actions
  const handleNavGoHome = () => {
    clearAllTimeouts();
    resetAllStates();
    setCurrentView('landing');
  };

  const handleNavGoPhotography = () => {
    if (currentView !== 'selection') {
      handleEnterPhotography();
    }
  };

  const handleNavGoAI = () => {
    if (currentView !== 'ai-selection') {
      handleEnterAI();
    }
  };

  const handleOpenInteractiveMap = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentView('interactive-map');
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 500);
  };

  const handleOpenTheoryOfEverything = () => {
    // Navigate to the Theory of Everything page
    if (typeof window !== 'undefined') {
      window.location.href = '/theory-of-everything';
    }
  };

  const handleNavGoTheoryOfEverything = () => {
    // Navigate to the Theory of Everything page
    if (typeof window !== 'undefined') {
      window.location.href = '/theory-of-everything';
    }
  };

  // Handle loading completion
  const handleLoadingComplete = () => {
    setShowLoading(false);
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      {/* Loading Experience */}
      {showLoading && (
        <LoadingExperience 
          onLoadingComplete={handleLoadingComplete}
        />
      )}
      
      {/* Custom cursor is now in the layout */}
      
      {/* Animated border */}
      {/* Animated border that appears after the divider animation */}
      <AnimatedBorder startSide={borderStartSide} isActive={showBorder} reverse={borderReverse} />
      {/* Background atmospheric gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-blue-400/20"></div>
      
      {!isMounted ? (
        // Server-side rendering placeholder
        <div className="h-full w-full flex items-center justify-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      ) : (
        <>
          {/* Always render LandingPage as base layer */}
          <LandingPage 
            onEnterGlobe={handleEnterPhotography} 
            onAIClick={handleEnterAI}
            currentView={currentView}
            isTransitioning={isTransitioning && currentView !== 'landing'}
            shouldReverseDivider={shouldReverseDivider}
            lastClickedSide={lastClickedSide}
            hideLandingText={hideLandingText}
            isNavOpen={isNavOpen}
            onNavToggle={handleNavToggle}
            onGoHome={handleNavGoHome}
            onGoPhotography={handleNavGoPhotography}
            onGoAI={handleNavGoAI}
            onGoTheoryOfEverything={handleNavGoTheoryOfEverything}
          />
          
          {/* Overlay other views on top of landing page */}
          {currentView === 'selection' && (
            <div className="absolute inset-0 z-10">
              <ViewSelection
                onSelectGallery={handleSelectGallery}
                onSelectGlobe={handleSelectGlobe}
                onBackClick={handleBackClick}
                isTransitioning={isTransitioning}
              />
            </div>
          )}
          
          {currentView === 'gallery' && (
            <div className="absolute inset-0 z-10">
              <GalleryView
                locations={locations}
                onLocationClick={handleLocationClick}
                onBackClick={handleBackClick}
                onSwitchToGlobe={handleSwitchView}
                isTransitioning={isTransitioning}
              />
            </div>
          )}
          
          {currentView === 'globe' && (
            <div className="absolute inset-0 z-10">
              <GlobeView 
                locations={locations}
                onLocationClick={handleLocationClick}
                onBackClick={handleBackClick}
                onSwitchToGallery={handleSwitchView}
                isTransitioning={isTransitioning}
              />
            </div>
          )}
          
          {currentView === 'ai-selection' && (
            <div className="absolute inset-0 z-10">
              <AISelectionPage
                onBackClick={handleBackClick}
                onOpenInteractiveMap={handleOpenInteractiveMap}
                onOpenTheoryOfEverything={handleOpenTheoryOfEverything}
                isTransitioning={isTransitioning}
              />
            </div>
          )}
          
          {currentView === 'interactive-map' && (
            <div className="absolute inset-0 z-10">
              <InteractiveKnowledgeMap onBackClick={handleBackClick} />
            </div>
          )}
          
          {currentView === 'ai' && (
            <div className="absolute inset-0 z-10">
              <InteractiveKnowledgeMap onBackClick={handleBackClick} />
            </div>
          )}
        </>
      )}

      {/* Global Navigation Button - Always available on all pages */}
      {currentView !== 'landing' && (
        <button
          onClick={handleNavToggle}
          className="fixed top-6 right-6 z-[100] w-12 h-12 flex items-center justify-center bg-black/30 backdrop-blur-sm border border-white/20 rounded-full hover:scale-110 transition-all duration-300 cursor-pointer group"
          aria-label="Navigation Menu"
        >
          <svg 
            className={`w-6 h-6 text-white transition-all duration-300 group-hover:text-blue-300 ${
              isNavOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
            }`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg 
            className={`w-6 h-6 text-white absolute transition-all duration-300 group-hover:text-red-300 ${
              isNavOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-0'
            }`}
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}

      {/* Global Navigation Overlay - Available on all pages */}
      {isNavOpen && (
        <div className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-lg">
          {/* Close overlay when clicking background */}
          <div 
            className="absolute inset-0"
            onClick={handleNavToggle}
          />
          
          {/* Menu Items Container */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="flex flex-col space-y-6 text-white pointer-events-auto">
              <button
                onClick={() => {
                  handleNavToggle();
                  setTimeout(() => handleNavGoHome(), 100);
                }}
                className="px-12 py-4 text-2xl font-semibold bg-white/10 text-white hover:bg-white hover:text-black rounded-xl transition-all duration-300 border border-white/30 hover:border-white hover:scale-105 backdrop-blur-sm"
              >
                🏠 Home
              </button>
              
              <button
                onClick={() => {
                  handleNavToggle();
                  setTimeout(() => handleNavGoPhotography(), 100);
                }}
                className="px-12 py-4 text-2xl font-semibold bg-white/10 text-white hover:bg-white hover:text-black rounded-xl transition-all duration-300 border border-white/30 hover:border-white hover:scale-105 backdrop-blur-sm"
              >
                📸 Photography
              </button>
              
              <button
                onClick={() => {
                  handleNavToggle();
                  setTimeout(() => handleNavGoAI(), 100);
                }}
                className="px-12 py-4 text-2xl font-semibold bg-white/10 text-white hover:bg-white hover:text-black rounded-xl transition-all duration-300 border border-white/30 hover:border-white hover:scale-105 backdrop-blur-sm"
              >
                🤖 AI Projects
              </button>
              
              <button
                onClick={() => {
                  handleNavToggle();
                  setTimeout(() => handleNavGoTheoryOfEverything(), 100);
                }}
                className="px-12 py-4 text-2xl font-semibold bg-white/10 text-white hover:bg-white hover:text-black rounded-xl transition-all duration-300 border border-white/30 hover:border-white hover:scale-105 backdrop-blur-sm"
              >
                🌌 Theory of Everything
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading/Transition overlay when needed */}
      {selectedLocation && (
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          {/* Close button */}
          <button
            onClick={() => setSelectedLocation(null)}
            className="absolute top-8 right-8 z-60 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full border border-white/20 flex items-center justify-center hover:bg-white/20 transition-all duration-300 group"
            aria-label="Close"
          >
            <svg 
              className="w-6 h-6 text-white group-hover:scale-110 transition-transform duration-200" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M6 18L18 6M6 6l12 12" 
              />
            </svg>
          </button>
          
          <div className="text-white text-2xl font-bold tracking-wide">
            Traveling to {selectedLocation.name}...
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotographyPortfolio;