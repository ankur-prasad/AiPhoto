"use client";

import React from 'react';
import { Globe, Grid3X3, Home } from 'lucide-react';

interface ViewSelectionProps {
  onSelectGallery: () => void;
  onSelectGlobe: () => void;
  onBackClick: () => void;
  isTransitioning: boolean;
}

const ViewSelection: React.FC<ViewSelectionProps> = ({ 
  onSelectGallery, 
  onSelectGlobe,
  onBackClick,
  isTransitioning 
}) => {
  return (
    <div className={`h-full w-full flex flex-col transition-opacity duration-1000 ${isTransitioning ? 'opacity-0' : 'opacity-100'} relative`}>
      {/* Teardrop back button integrated with left border */}
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 z-20">
        <button
          onClick={onBackClick}
          className="relative w-12 h-16 group"
        >
          {/* Teardrop shape - uniform border and matching colors */}
          <div className="absolute inset-0 bg-cyan-400/80 border-2 border-cyan-400/40 rounded-r-full hover:bg-cyan-300/80 hover:border-cyan-300/50 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,255,0.3)] backdrop-blur-sm"></div>
          {/* Home icon */}
          <div className="absolute inset-0 flex items-center justify-center pl-1">
            <Home size={14} className="text-white group-hover:text-cyan-100 transition-colors duration-300" strokeWidth={1.5} />
          </div>
        </button>
      </div>

      {/* Header */}
      <div className="py-6 px-10 flex items-center justify-between">
        <div className="flex items-center space-x-6 ml-12">
          <div>
            <h1 className="text-5xl font-bold text-white tracking-wider">PHOTOGRAPHY</h1>
            <p className="text-white/60 mt-2 tracking-wide">Select your preferred viewing experience</p>
          </div>
        </div>
      </div>
      
      {/* View Selection */}
      <div className="flex-1 flex items-center justify-center gap-10 px-10">
        {/* Gallery View Option */}
        <div 
          onClick={onSelectGallery}
          className="w-1/2 max-w-xl h-80 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 flex flex-col items-center justify-center gap-6 cursor-pointer transition-all duration-300 hover:bg-white/10 group"
        >
          <div className="w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center">
            <Grid3X3 size={36} className="text-cyan-400 group-hover:text-cyan-300 transition-colors" />
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-white mb-2">Gallery View</h3>
            <p className="text-white/60 max-w-md px-6">Browse photos in a traditional gallery layout with detailed information and descriptions.</p>
          </div>
        </div>
        
        {/* Globe View Option */}
        <div 
          onClick={onSelectGlobe}
          className="w-1/2 max-w-xl h-80 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 flex flex-col items-center justify-center gap-6 cursor-pointer transition-all duration-300 hover:bg-white/10 group"
        >
          <div className="w-20 h-20 rounded-full bg-cyan-500/20 flex items-center justify-center">
            <Globe size={36} className="text-cyan-400 group-hover:text-cyan-300 transition-colors" />
          </div>
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-white mb-2">Globe View</h3>
            <p className="text-white/60 max-w-md px-6">Explore photos geographically on an interactive 3D globe with location markers.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewSelection;