import React, { useState, useEffect, useRef, useCallback } from 'react';
import LandingPage from './LandingPage';
import ViewSelection from './ViewSelection';
import GalleryView from './GalleryView';
import FavoritesView from './FavoritesView';
import CategoryView from './CategoryView';
import LoadingExperience from './LoadingExperience';
import AnimatedGradientBackground from './AnimatedGradientBackground';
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
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [loadingExiting, setLoadingExiting] = useState(false);
  const [currentView, setCurrentView] = useState<'landing' | 'selection' | 'gallery' | 'globe' | 'favorites' | 'category' | 'ai' | 'ai-selection' | 'interactive-map'>('landing');
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showBorder, setShowBorder] = useState(false);
  const [borderStartSide, setBorderStartSide] = useState<'left' | 'right'>('right');
  const [borderReverse, setBorderReverse] = useState(false);
  const [shouldReverseDivider, setShouldReverseDivider] = useState(false);
  const [lastClickedSide, setLastClickedSide] = useState<'left' | 'right' | null>(null);
  const [hideLandingText, setHideLandingText] = useState(false);
  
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
    
    // Add loading class to body to prevent purple background flash
    if (typeof document !== 'undefined') {
      document.body.classList.add('loading');
    }
    
    // Cleanup on unmount
    return () => {
      clearAllTimeouts();
      if (typeof document !== 'undefined') {
        document.body.classList.remove('loading');
      }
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
      // Normal back behavior for gallery/globe/favorites/category views
      setIsTransitioning(true);
      
      addTimeout(() => {
        if (currentView === 'gallery' || currentView === 'globe' || currentView === 'favorites' || currentView === 'category') {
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
  
  const handleSelectFavorites = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentView('favorites');
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 500);
  };
  
  const handleSelectCategory = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentView('category');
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

  // Handle navigation menu actions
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

  // Handle loading completion
  const handleLoadingComplete = () => {
    // Immediately start showing LandingPage
    setLoadingComplete(true);
    
    // Remove loading class and add loaded class to body
    if (typeof document !== 'undefined') {
      document.body.classList.remove('loading');
      document.body.classList.add('loaded');
    }
  };

  // Handle when loading starts exiting
  const handleLoadingExit = useCallback(() => {
    setLoadingExiting(true);
    // Remove LoadingExperience from DOM after fade completes
    setTimeout(() => {
      setShowLoading(false);
    }, 300); // Match the fade duration
  }, []);

  return (
    <div className="h-screen w-full overflow-hidden bg-slate-900 relative">
      {/* Animated Gradient Background - always present */}
      <AnimatedGradientBackground
        containerClassName="z-0"
      />
      
      {/* Loading Experience */}
      {showLoading && (
        <LoadingExperience 
          onLoadingComplete={handleLoadingComplete}
          onLoadingExit={handleLoadingExit}
        />
      )}
      
      {/* Animated border - disabled on ViewSelection or when divider is moved to side */}
      <AnimatedBorder startSide={borderStartSide} isActive={showBorder && currentView !== 'selection' && lastClickedSide === null} reverse={borderReverse} />
      
      {!isMounted ? (
        // Server-side rendering placeholder
        <div className="h-full w-full flex items-center justify-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      ) : (
        <>
          {/* Render LandingPage when loading is complete (allows overlap) */}
          {loadingComplete && (
            <LandingPage 
              onEnterGlobe={handleEnterPhotography} 
            onAIClick={handleEnterAI}
            currentView={currentView}
            isTransitioning={isTransitioning && currentView !== 'landing'}
            shouldReverseDivider={shouldReverseDivider}
            lastClickedSide={lastClickedSide}
            hideLandingText={hideLandingText}
          />
          )}
          
          {/* Overlay other views on top of landing page */}
          {currentView === 'selection' && (
            <div className="absolute inset-0 z-10">
              <ViewSelection
                onSelectGallery={handleSelectGallery}
                onSelectGlobe={handleSelectGlobe}
                onSelectFavorites={handleSelectFavorites}
                onSelectCategory={handleSelectCategory}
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
          
          {currentView === 'favorites' && (
            <div className="absolute inset-0 z-10">
              <FavoritesView
                onBackClick={handleBackClick}
                isTransitioning={isTransitioning}
              />
            </div>
          )}
          
          {currentView === 'category' && (
            <div className="absolute inset-0 z-10">
              <CategoryView
                onBackClick={handleBackClick}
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