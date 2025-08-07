"use client";

import React, { useState } from 'react';
import LocationList from './LocationList';
import { Location } from '@/data/types';
import { Grid3X3 } from 'lucide-react';
import { CobeGlobe } from './CobeGlobe';

interface GlobeViewProps {
  locations: Location[];
  onLocationClick: (location: Location) => void;
  onBackClick: () => void;
  onSwitchToGallery?: () => void;
  isTransitioning: boolean;
}

const GlobeView: React.FC<GlobeViewProps> = ({ 
  locations, 
  onLocationClick, 
  onBackClick,
  onSwitchToGallery,
  isTransitioning
}) => {
  const [activeLocation, setActiveLocation] = useState<Location | null>(null);

  const handleLocationSelect = (location: Location) => {
    setActiveLocation(location);
    onLocationClick(location);
  };

  return (
    <div className={`relative h-full flex transition-all duration-1000 ease-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      {/* Left Side - Location List */}
      <LocationList 
        locations={locations} 
        onLocationSelect={handleLocationSelect}
        activeLocation={activeLocation}
      />

      {/* Right Side - Globe Container */}
      <div className="flex-1 relative bg-gradient-to-br from-slate-900 to-purple-900 flex items-center justify-center">
        {/* COBE Globe */}
        <CobeGlobe 
          className="w-full h-full"
          autoRotate={false}
          showMarkers={true}
          onMarkerClick={(locationIndex) => {
            if (locations[locationIndex]) {
              handleLocationSelect(locations[locationIndex]);
            }
          }}
        />
        
        {/* Globe instructions */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 text-sm">
          Click and drag to rotate • Click dots to view photos
        </div>

        {/* Header with back button and view switch */}
        <div className="absolute top-8 left-8 right-8 flex justify-between items-center">
          <button
            onClick={onBackClick}
            className="p-3 px-6 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 text-white cursor-pointer"
          >
            ← Back
          </button>
          
          {onSwitchToGallery && (
            <div className="flex items-center">
              <h1 className="text-4xl font-bold text-white tracking-wider mr-6">PHOTOGRAPHY</h1>
              <button
                onClick={onSwitchToGallery}
                className="py-2 px-4 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 text-white flex items-center gap-2 cursor-pointer"
              >
                <Grid3X3 size={18} />
                <span>Switch to Gallery View</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GlobeView;