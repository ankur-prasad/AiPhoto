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
  
  // Handle client-side only state
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleEnterPhotography = () => {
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
    setSelectedLocation(location);
    // We'll keep this open until user closes it in the gallery view
    // For globe view, we can add a timeout to auto-close
    if (currentView === 'globe') {
      setTimeout(() => {
        setSelectedLocation(null);
      }, 3000);
    }
  };

  const handleBackClick = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      // If in gallery or globe view, go back to selection screen
      if (currentView === 'gallery' || currentView === 'globe') {
        setCurrentView('selection');
      } else {
        // Otherwise go back to landing and hide border
        setShowBorder(false);
        setCurrentView('landing');
      }
      
      // Allow a brief moment for the transition to start before removing the transition state
      setTimeout(() => {
        setIsTransitioning(false);
      }, 100);
    }, 1000);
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
            />
          )}
          
          {currentView === 'selection' && (
            <ViewSelection
              onSelectGallery={handleSelectGallery}
              onSelectGlobe={handleSelectGlobe}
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
          <div className="text-white text-2xl font-bold tracking-wide">
            Traveling to {selectedLocation.name}...
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotographyPortfolio;