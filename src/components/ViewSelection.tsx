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
      {/* Teardrop Home Button - extends from left border */}
      <button
        onClick={onBackClick}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-20 cursor-pointer group teardrop-button-left"
        style={{
          width: '60px',
          height: '40px',
          background: 'linear-gradient(to right, rgba(255,255,255,0.1), rgba(255,255,255,0.15))',
          backdropFilter: 'blur(10px)',
          borderRadius: '0 20px 20px 0',
          border: '1px solid rgba(255,255,255,0.2)',
          borderLeft: 'none',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'linear-gradient(to right, rgba(255,255,255,0.15), rgba(255,255,255,0.25))';
          e.currentTarget.style.width = '70px';
          e.currentTarget.style.boxShadow = '0 6px 20px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'linear-gradient(to right, rgba(255,255,255,0.1), rgba(255,255,255,0.15))';
          e.currentTarget.style.width = '60px';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }}
      >
        <div className="flex items-center justify-center w-full h-full">
          <Home size={18} className="text-white ml-2" />
        </div>
      </button>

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