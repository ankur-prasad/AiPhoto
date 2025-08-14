"use client";

import React, { useState, useRef } from 'react';
import LocationList from './LocationList';
import { Location } from '@/data/types';
import { CesiumGlobe } from './CesiumGlobe';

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
  const [isLiveTime, setIsLiveTime] = useState(false);
  const cesiumGlobeRef = useRef<{ viewer: any } | null>(null);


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
      <div className="flex-1 relative bg-gradient-to-br from-slate-900 to-blue-900 flex items-center justify-center">
        {/* Cesium Globe */}
        <CesiumGlobe 
          ref={cesiumGlobeRef}
          className="w-full h-full"
          locations={locations}
          autoRotate={false}
          showMarkers={true}
          onLocationClick={(locationIndex: number) => {
            if (locations[locationIndex]) {
              handleLocationSelect(locations[locationIndex]);
            }
          }}
        />

        {/* Header with back button and title */}
        <div className="absolute top-8 left-8 flex items-center gap-6">
          <button
            onClick={onBackClick}
            className="p-3 px-6 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 text-white cursor-pointer"
          >
            ← Back
          </button>
          <h1 className="text-4xl font-bold text-white tracking-wider">GLOBE VIEW</h1>
        </div>

        {/* Top right control buttons removed */}
      </div>
    </div>
  );
};

export default GlobeView;