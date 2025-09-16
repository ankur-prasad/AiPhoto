"use client";

import React from 'react';
import { Star } from 'lucide-react';

interface FavoritesViewProps {
  onBackClick: () => void;
  isTransitioning: boolean;
}

const FavoritesView: React.FC<FavoritesViewProps> = ({ 
  onBackClick,
  isTransitioning 
}) => {
  return (
    <div className={`h-full w-full overflow-hidden flex flex-col transition-opacity duration-1000 ${isTransitioning ? 'opacity-0' : 'opacity-100'} relative`}>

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
