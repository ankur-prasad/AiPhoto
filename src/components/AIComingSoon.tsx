import React, { useState, useEffect } from 'react';
import { Home } from 'lucide-react';

interface AIComingSoonProps {
  onBackClick: () => void;
  isTransitioning: boolean;
}

const AIComingSoon: React.FC<AIComingSoonProps> = ({ onBackClick, isTransitioning }) => {
  const [text, setText] = useState("");
  const fullText = "Still building, come back soon";
  const typingSpeed = 80; // ms per character
  const pauseBeforeDelete = 2000; // ms to wait before starting to delete
  const deleteSpeed = 40; // ms per character when deleting
  const pauseBeforeRestart = 800; // ms to wait before starting to type again
  
  // Manage the typing animation
  useEffect(() => {
    let timer: NodeJS.Timeout;
    let isDeleting = false;
    let currentIndex = 0;
    
    const animateText = () => {
      // Clear any existing timer
      if (timer) clearTimeout(timer);
      
      if (!isDeleting) {
        // Typing mode
        setText(fullText.substring(0, currentIndex + 1));
        currentIndex++;
        
        if (currentIndex === fullText.length) {
          // Reached the end of text, prepare to delete
          isDeleting = true;
          timer = setTimeout(animateText, pauseBeforeDelete);
        } else {
          // Continue typing
          timer = setTimeout(animateText, typingSpeed);
        }
      } else {
        // Deleting mode
        setText(fullText.substring(0, currentIndex));
        currentIndex--;
        
        if (currentIndex === 0) {
          // Finished deleting, prepare to type again
          isDeleting = false;
          timer = setTimeout(animateText, pauseBeforeRestart);
        } else {
          // Continue deleting
          timer = setTimeout(animateText, deleteSpeed);
        }
      }
    };
    
    // Start the animation
    timer = setTimeout(animateText, pauseBeforeRestart);
    
    // Cleanup on unmount
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);
  
  return (
    <div className={`h-full w-full flex flex-col items-center justify-center relative transition-opacity duration-1000 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      {/* Teardrop back button integrated with right border */}
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 z-20">
        <button
          onClick={onBackClick}
          className="relative w-12 h-16 group"
        >
          {/* Teardrop shape - uniform border and matching colors */}
          <div className="absolute inset-0 bg-cyan-400/80 border-2 border-cyan-400/40 rounded-l-full hover:bg-cyan-300/80 hover:border-cyan-300/50 transition-all duration-300 shadow-[0_0_15px_rgba(0,255,255,0.3)] backdrop-blur-sm"></div>
          {/* Home icon */}
          <div className="absolute inset-0 flex items-center justify-center pr-1">
            <Home size={14} className="text-white group-hover:text-cyan-100 transition-colors duration-300" strokeWidth={1.5} />
          </div>
        </button>
      </div>

      {/* AI-themed background with grid and particles */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid lines */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        
        {/* Glowing orb representing AI */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-3xl"></div>
        
        {/* Circuit-like lines */}
        <div className="absolute bottom-0 left-0 w-full h-64 bg-circuit-pattern opacity-10"></div>
      </div>
      
      {/* Main content - glass panel with typing text - wider for one-line text */}
      <div className="z-10 glass-morphism p-10 rounded-xl max-w-3xl w-full text-center relative">
        <h2 className="text-4xl font-bold text-white mb-6 h-14 flex items-center justify-center whitespace-nowrap">
          {text}
          <span className="inline-block w-1 h-8 bg-white/70 ml-1 align-middle animate-blink"></span>
        </h2>
      </div>
    </div>
  );
};

export default AIComingSoon;