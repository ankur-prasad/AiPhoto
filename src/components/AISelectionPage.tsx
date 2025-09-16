'use client';

import React from 'react';
import { Card } from '@/components/ui/card';
import { Home, Brain, Palette, ArrowRight } from 'lucide-react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';

interface AISelectionPageProps {
  onBackClick: () => void;
  onOpenAIImagination: () => void;
  onOpenConsciousAI: () => void;
  isTransitioning: boolean;
}

const AISelectionPage: React.FC<AISelectionPageProps> = ({ 
  onBackClick, 
  onOpenAIImagination, 
  onOpenConsciousAI,
  isTransitioning 
}) => {
  
  const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";
  
  return (
    <div className={`relative h-full w-full overflow-hidden flex flex-col items-center justify-center transition-all duration-1000 ease-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      
      {/* 3D Robot Background */}
      <div className="absolute inset-0 z-0">
        <InteractiveRobotSpline
          scene={ROBOT_SCENE_URL}
          className="w-full h-full"
        />
        {/* Dark overlay to ensure content is readable */}
        <div className="absolute inset-0 bg-black/25 backdrop-blur-[0.5px]" />
      </div>
      
      {/* Back button */}
      <button
        onClick={onBackClick}
        className="absolute top-8 left-8 p-3 px-6 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 text-white cursor-pointer z-50"
      >
        ← Back
      </button>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-6xl px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-wider drop-shadow-lg">
            AI PROJECTS
          </h1>
          <p className="text-xl text-white/90 max-w-2xl mx-auto drop-shadow-md">
            Explore my artificial intelligence projects and interactive experiences
          </p>
        </div>

        {/* Project Cards - Side by side layout */}
        <div className="flex justify-between items-center gap-8 max-w-7xl mx-auto px-4">
          
          {/* AI Imagination Card - Left Side */}
          <div className="w-80">
            <Card 
              className="group relative overflow-hidden bg-gradient-to-br from-slate-800/90 to-purple-900/90 border-white/30 backdrop-blur-lg hover:border-white/50 transition-all duration-500 cursor-pointer transform hover:scale-105 shadow-2xl"
              onClick={onOpenAIImagination}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 rounded-lg bg-purple-500/20 text-purple-400">
                    <Palette size={24} />
                  </div>
                  <h3 className="text-white text-xl font-semibold">AI Imagination</h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  An LLM collaborates with a diffusion model that acts as its imagination, visualizing concepts and ideas as you discuss them in real-time conversation.
                </p>
                
                <div className="flex items-center text-purple-400 group-hover:text-purple-300 transition-colors duration-300 mb-4">
                  <span className="text-sm font-medium">Explore AI Imagination</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs bg-purple-500/20 text-purple-300 rounded-full">LLM Integration</span>
                  <span className="px-3 py-1 text-xs bg-pink-500/20 text-pink-300 rounded-full">Diffusion Models</span>
                  <span className="px-3 py-1 text-xs bg-blue-500/20 text-blue-300 rounded-full">Visual Thinking</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Center Space for Robot Visibility */}
          <div className="flex-1 flex flex-col items-center justify-center min-h-[400px]">
          </div>

          {/* Conscious AI Card - Right Side */}
          <div className="w-80">
            <Card 
              className="group relative overflow-hidden bg-gradient-to-br from-slate-800/90 to-orange-900/90 border-white/30 backdrop-blur-lg hover:border-white/50 transition-all duration-500 cursor-pointer transform hover:scale-105 shadow-2xl"
              onClick={onOpenConsciousAI}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10 p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 rounded-lg bg-orange-500/20 text-orange-400">
                    <Brain size={24} />
                  </div>
                  <h3 className="text-white text-xl font-semibold">Conscious AI</h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">
                  Explore the foundations of artificial consciousness built from the ground up, integrating principles from my Theory of Everything framework.
                </p>
                
                <div className="flex items-center text-orange-400 group-hover:text-orange-300 transition-colors duration-300 mb-4">
                  <span className="text-sm font-medium">Explore Conscious AI</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs bg-orange-500/20 text-orange-300 rounded-full">Consciousness</span>
                  <span className="px-3 py-1 text-xs bg-red-500/20 text-red-300 rounded-full">AI Architecture</span>
                  <span className="px-3 py-1 text-xs bg-yellow-500/20 text-yellow-300 rounded-full">Awareness Systems</span>
                </div>
              </div>
            </Card>
          </div>
          
        </div>

        {/* Footer text */}
        <div className="text-center mt-8">
          <p className="text-white/70 text-sm drop-shadow-md">
            Both projects explore different aspects of AI consciousness - from visual imagination to foundational awareness systems
          </p>
        </div>
      </div>
    </div>
  );
};

export default AISelectionPage;
