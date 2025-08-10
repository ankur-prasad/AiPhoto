"use client";

import React from 'react';
import { Star, Home } from 'lucide-react';

interface FavoritesViewProps {
  onBackClick: () => void;
  isTransitioning: boolean;
}

const FavoritesView: React.FC<FavoritesViewProps> = ({ 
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
            <h1 className="text-5xl font-bold text-white tracking-wider">MY FAVORITES</h1>
            <p className="text-white/60 mt-2 tracking-wide">A curated collection of my most cherished photographs</p>
          </div>
        </div>
      </div>
      
      {/* Coming Soon Content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center max-w-2xl px-8">
          <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-amber-300/30 to-yellow-500/30 rounded-full flex items-center justify-center">
            <Star size={60} className="text-amber-300" />
          </div>
          
          <h2 className="text-4xl font-bold text-white mb-6 tracking-wide">Coming Soon</h2>
          
          <p className="text-xl text-white/70 mb-8 leading-relaxed">
            I&apos;m carefully curating a special collection of my favorite photographs 
            that have captured moments, emotions, and stories closest to my heart.
          </p>
          
          <div className="bg-stone-100/10 backdrop-blur-md rounded-xl border border-stone-300/20 p-8">
            <h3 className="text-2xl font-semibold text-white mb-4">What to Expect</h3>
            <ul className="text-white/60 space-y-3 text-left max-w-lg mx-auto">
              <li className="flex items-start">
                <span className="text-amber-300 mr-3">★</span>
                Personal stories behind each photograph
              </li>
              <li className="flex items-start">
                <span className="text-amber-300 mr-3">★</span>
                Technical insights and creative process
              </li>
              <li className="flex items-start">
                <span className="text-amber-300 mr-3">★</span>
                High-resolution viewing experience
              </li>
              <li className="flex items-start">
                <span className="text-amber-300 mr-3">★</span>
                Interactive storytelling elements
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FavoritesView;
