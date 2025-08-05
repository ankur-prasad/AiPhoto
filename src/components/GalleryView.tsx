"use client";

import React, { useState } from 'react';
import { ChevronLeft, Globe } from 'lucide-react';
import { Location } from '@/data/types';

interface GalleryViewProps {
  locations: Location[];
  onLocationClick: (location: Location) => void;
  onBackClick: () => void;
  onSwitchToGlobe: () => void;
  isTransitioning: boolean;
}

const GalleryView: React.FC<GalleryViewProps> = ({ 
  locations, 
  onLocationClick, 
  onBackClick,
  onSwitchToGlobe,
  isTransitioning 
}) => {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  
  const handlePhotoClick = (location: Location) => {
    setSelectedLocation(location);
    onLocationClick(location);
  };
  
  return (
    <div className={`relative h-full w-full flex flex-col transition-all duration-1000 ease-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      {/* Header with title and back button */}
      <div className="py-6 px-10 flex items-center justify-between">
        <div className="flex items-center space-x-6">
          <button
            onClick={onBackClick}
            className="p-3 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 text-white cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <h1 className="text-4xl font-bold text-white tracking-wider">PHOTOGRAPHY</h1>
        </div>
        
        <button
          onClick={onSwitchToGlobe}
          className="py-2 px-4 rounded-lg bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 text-white flex items-center gap-2 cursor-pointer"
        >
          <Globe size={18} />
          <span>Switch to Globe View</span>
        </button>
      </div>
      
      {/* Gallery Grid */}
      <div className="flex-1 overflow-y-auto p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {locations.map((location) => (
          <div 
            key={location.id} 
            className="relative group cursor-pointer overflow-hidden rounded-xl"
            onClick={() => handlePhotoClick(location)}
          >
            {/* Photo */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <img 
                src={location.image} 
                alt={location.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Overlay with info */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-semibold">{location.name}</h3>
                <p className="text-white/80 text-sm">{location.country}</p>
              </div>
            </div>
            
            {/* Location tag */}
            <div className="absolute top-4 right-4 py-1 px-3 bg-cyan-500/90 backdrop-blur-sm rounded-full text-xs text-white font-medium">
              {location.country}
            </div>
          </div>
        ))}
      </div>
      
      {/* Photo Viewer Modal */}
      {selectedLocation && (
        <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="relative max-w-6xl max-h-[90vh] w-full flex flex-col">
            {/* Close button */}
            <button
              onClick={() => setSelectedLocation(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
            >
              ×
            </button>
            
            {/* Image */}
            <div className="relative flex-1 min-h-0">
              <img
                src={selectedLocation.image}
                alt={selectedLocation.name}
                className="w-full h-full object-contain"
              />
            </div>
            
            {/* Photo info */}
            <div className="p-6 bg-black/60 backdrop-blur-md">
              <h2 className="text-2xl font-bold text-white mb-2">{selectedLocation.name}</h2>
              <p className="text-white/80">{selectedLocation.description || 'No description available.'}</p>
              <div className="mt-4 flex items-center gap-4">
                <div className="py-1 px-3 bg-cyan-500/90 backdrop-blur-sm rounded-full text-xs text-white font-medium">
                  {selectedLocation.country}
                </div>
                <div className="text-white/60 text-sm">
                  {selectedLocation.coordinates[0].toFixed(2)}°, {selectedLocation.coordinates[1].toFixed(2)}°
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryView;