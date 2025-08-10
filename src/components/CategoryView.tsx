"use client";

import React from 'react';
import { Layers, Home } from 'lucide-react';

interface CategoryViewProps {
  onBackClick: () => void;
  isTransitioning: boolean;
}

const CategoryView: React.FC<CategoryViewProps> = ({ 
  onBackClick,
  isTransitioning 
}) => {
  return (
    <div className={`h-full w-full flex flex-col transition-opacity duration-1000 ${isTransitioning ? 'opacity-0' : 'opacity-100'} relative`}>
      {/* Teardrop Home Button - extends from left border */}
      <button
        onClick={onBackClick}
        className="absolute left-0 top-1/2 transform -translate-y-1/2 z-50 group"
        style={{
          width: '50px',
          height: '100px',
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(10px)',
          borderRadius: '0 50px 50px 0',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderLeft: 'none',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
        }}
      >
        <div className="flex items-center justify-center w-full h-full pl-2">
          <Home size={20} className="text-white group-hover:scale-110 transition-transform duration-200" />
        </div>
        
        {/* Hover effect overlay */}
        <div 
          className="absolute inset-0 bg-white/10 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ borderRadius: '0 50px 50px 0' }}
        />
      </button>

      {/* Header */}
      <div className="py-6 px-10 flex items-center justify-between">
        <div className="flex items-center space-x-6 ml-12">
          <div>
            <h1 className="text-5xl font-bold text-white tracking-wider">BY CATEGORY</h1>
            <p className="text-white/60 mt-2 tracking-wide">Explore photographs organized by themes and subjects</p>
          </div>
        </div>
      </div>
      
      {/* Coming Soon Content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-2xl px-8">
          <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-purple-400/20 to-blue-500/20 rounded-full flex items-center justify-center">
            <Layers size={60} className="text-purple-400" />
          </div>
          
          <h2 className="text-4xl font-bold text-white mb-6 tracking-wide">Coming Soon</h2>
          
          <p className="text-xl text-white/70 mb-8 leading-relaxed">
            An organized collection where you can explore my photography through 
            different themes, subjects, and artistic approaches.
          </p>
          
          <div className="bg-white/5 backdrop-blur-md rounded-xl border border-white/10 p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">Planned Categories</h3>
            <div className="grid grid-cols-2 gap-4 text-white/60 text-left max-w-lg mx-auto">
              <div className="space-y-3">
                <div className="flex items-start">
                  <span className="text-purple-400 mr-3">▶</span>
                  Landscapes
                </div>
                <div className="flex items-start">
                  <span className="text-purple-400 mr-3">▶</span>
                  Portraits
                </div>
                <div className="flex items-start">
                  <span className="text-purple-400 mr-3">▶</span>
                  Street Photography
                </div>
                <div className="flex items-start">
                  <span className="text-purple-400 mr-3">▶</span>
                  Architecture
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start">
                  <span className="text-purple-400 mr-3">▶</span>
                  Nature & Wildlife
                </div>
                <div className="flex items-start">
                  <span className="text-purple-400 mr-3">▶</span>
                  Travel
                </div>
                <div className="flex items-start">
                  <span className="text-purple-400 mr-3">▶</span>
                  Abstract
                </div>
                <div className="flex items-start">
                  <span className="text-purple-400 mr-3">▶</span>
                  Black & White
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryView;
