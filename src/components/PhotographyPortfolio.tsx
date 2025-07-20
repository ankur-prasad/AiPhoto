import React, { useState, useEffect } from 'react';
import LandingPage from './LandingPage';
import ViewSelection from './ViewSelection';
import GalleryView from './GalleryView';
import dynamic from 'next/dynamic';
import { Location } from '@/data/types';
import { locations } from '@/data/locations';
import AIComingSoon from './AIComingSoon';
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
  const [currentView, setCurrentView] = useState<'landing' | 'selection' | 'gallery' | 'globe' | 'ai'>('landing');
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [showBorder, setShowBorder] = useState(false);
  const [borderStartSide, setBorderStartSide] = useState<'left' | 'right'>('right');
  const [borderReverse, setBorderReverse] = useState(false);
  const [shouldReverseDivider, setShouldReverseDivider] = useState(false);
  const [lastClickedSide, setLastClickedSide] = useState<'left' | 'right' | null>(null);
  
  // Handle client-side only state
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Reset reverse divider state when transitioning to non-landing views
  useEffect(() => {
    if (currentView !== 'landing') {
      setShouldReverseDivider(false);
    }
  }, [currentView]);

  const handleEnterPhotography = () => {
    // Track that right side (photography) was clicked - but don't trigger reverse animation
    setLastClickedSide('right');
    
    // Reset reverse divider state to prevent unwanted reverse animations
    setShouldReverseDivider(false);
    
    // First, only start the border animation without transitioning the view
    // Set border to start from left side
    setBorderStartSide('left');
    
    // Show the border after the divider animation completes
    setTimeout(() => {
      setShowBorder(true);
    }, 1300);
    
    // After the border animation completes, then transition to the next view
    setTimeout(() => {
      setIsTransitioning(true);
      
      // Short delay to start the fade-out
      setTimeout(() => {
        setCurrentView('selection');
        setIsTransitioning(false);
      }, 500);
    }, 2500); // Wait for border animation to complete before transitioning
  };
  
  const handleEnterAI = () => {
    // Track that left side (AI) was clicked - but don't trigger reverse animation
    setLastClickedSide('left');
    
    // Reset reverse divider state to prevent unwanted reverse animations
    setShouldReverseDivider(false);
    
    // First, only start the border animation without transitioning the view
    // Set border to start from right side
    setBorderStartSide('right');
    
    // Show the border after the divider animation completes
    setTimeout(() => {
      setShowBorder(true);
    }, 1300);
    
    // After the border animation completes, then transition to the next view
    setTimeout(() => {
      setIsTransitioning(true);
      
      // Short delay to start the fade-out
      setTimeout(() => {
        setCurrentView('ai');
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
    // Only trigger reverse animation when coming back from selection or AI views
    // This ensures reverse animation only happens when the home button is clicked
    if (currentView === 'selection' || currentView === 'ai') {
      // Start transition and switch to landing page with fade
      setIsTransitioning(true);
      
      setTimeout(() => {
        setCurrentView('landing');
        
        // Start reverse animations shortly after page switch
        // Only if we have a valid lastClickedSide (from the previous forward navigation)
        if (lastClickedSide) {
          setTimeout(() => {
            // Start border reverse first
            setBorderReverse(true);
            
            // Start divider reverse just 50ms after border starts
            setTimeout(() => {
              setShouldReverseDivider(true);
            }, 50); // Very short delay after border starts
            
            setIsTransitioning(false);
          }, 100);
        } else {
          // No reverse animation needed, just finish transition
          setIsTransitioning(false);
        }
        
        // Clean up after animations complete
        setTimeout(() => {
          setShowBorder(false);
          setBorderReverse(false);
          setShouldReverseDivider(false);
          // Clear the lastClickedSide after reverse animation to prevent future unwanted triggers
          setLastClickedSide(null);
        }, 3000); // Border (2000ms) + Divider (1000ms) + buffer
      }, 500); // Controlled fade transition
    } else {
      // Normal back behavior for gallery/globe views
      setIsTransitioning(true);
      
      setTimeout(() => {
        if (currentView === 'gallery' || currentView === 'globe') {
          setCurrentView('selection');
        }
        
        setTimeout(() => {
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

  return (
    <div className="h-screen w-full overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      {/* Custom cursor is now in the layout */}
      
      {/* Animated border */}
      {/* Animated border that appears after the divider animation */}
      <AnimatedBorder startSide={borderStartSide} isActive={showBorder} />
      {/* Background atmospheric gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/10 to-blue-400/20"></div>
      
      {!isMounted ? (
        // Server-side rendering placeholder
        <div className="h-full w-full flex items-center justify-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      ) : (
        <>
          {currentView === 'landing' && (
            <LandingPage 
              onEnterGlobe={handleEnterPhotography} 
              onAIClick={handleEnterAI}
              isTransitioning={isTransitioning}
              shouldReverseDivider={shouldReverseDivider}
              lastClickedSide={lastClickedSide}
            />
          )}
          
          {currentView === 'selection' && (
            <ViewSelection
              onSelectGallery={handleSelectGallery}
              onSelectGlobe={handleSelectGlobe}
              onBackClick={handleBackClick}
              isTransitioning={isTransitioning}
            />
          )}
          
          {currentView === 'gallery' && (
            <GalleryView
              locations={locations}
              onLocationClick={handleLocationClick}
              onBackClick={handleBackClick}
              onSwitchToGlobe={handleSwitchView}
              isTransitioning={isTransitioning}
            />
          )}
          
          {currentView === 'globe' && (
            <GlobeView 
              locations={locations}
              onLocationClick={handleLocationClick}
              onBackClick={handleBackClick}
              onSwitchToGallery={handleSwitchView}
              isTransitioning={isTransitioning}
            />
          )}
          
          {currentView === 'ai' && (
            <AIComingSoon onBackClick={handleBackClick} isTransitioning={isTransitioning} />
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