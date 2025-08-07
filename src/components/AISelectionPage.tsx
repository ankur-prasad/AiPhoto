'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Home, Brain, Map, ArrowRight } from 'lucide-react';
import { InteractiveRobotSpline } from '@/components/blocks/interactive-3d-robot';

interface AISelectionPageProps {
  onBackClick: () => void;
  onOpenInteractiveMap: () => void;
  onOpenTheoryOfEverything: () => void;
  isTransitioning: boolean;
}

const AISelectionPage: React.FC<AISelectionPageProps> = ({ 
  onBackClick, 
  onOpenInteractiveMap, 
  onOpenTheoryOfEverything,
  isTransitioning 
}) => {
  
  const ROBOT_SCENE_URL = "https://prod.spline.design/PyzDhpQ9E5f1E3MT/scene.splinecode";
  
  return (
    <div className={`relative h-full w-full flex flex-col items-center justify-center transition-all duration-1000 ease-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      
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
          
          {/* Interactive Knowledge Map Card - Left Side */}
          <div className="w-80">
            <Card 
              className="group relative overflow-hidden bg-gradient-to-br from-slate-800/90 to-purple-900/90 border-white/30 backdrop-blur-lg hover:border-white/50 transition-all duration-500 cursor-pointer transform hover:scale-105 shadow-2xl"
              onClick={onOpenInteractiveMap}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 rounded-lg bg-blue-500/20 text-blue-400">
                    <Map size={24} />
                  </div>
                  <CardTitle className="text-white text-xl">Interactive Knowledge Map</CardTitle>
                </div>
                <CardDescription className="text-white/80 text-sm leading-relaxed">
                  Explore my knowledge and thoughts through an interactive, multi-scale visualization that reveals connections between concepts across different domains.
                </CardDescription>
              </CardHeader>
              
              <CardContent className="relative z-10">
                <div className="flex items-center text-blue-400 group-hover:text-blue-300 transition-colors duration-300">
                  <span className="text-sm font-medium">Explore Knowledge Map</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
                
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs bg-blue-500/20 text-blue-300 rounded-full">Interactive</span>
                  <span className="px-3 py-1 text-xs bg-purple-500/20 text-purple-300 rounded-full">D3.js</span>
                  <span className="px-3 py-1 text-xs bg-green-500/20 text-green-300 rounded-full">Knowledge Graphs</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Center Space for Robot Visibility */}
          <div className="flex-1 flex flex-col items-center justify-center min-h-[400px]">
          </div>

          {/* Theory of Everything Card - Right Side */}
          <div className="w-80">
            <Card 
              className="group relative overflow-hidden bg-gradient-to-br from-slate-800/90 to-orange-900/90 border-white/30 backdrop-blur-lg hover:border-white/50 transition-all duration-500 cursor-pointer transform hover:scale-105 shadow-2xl"
              onClick={onOpenTheoryOfEverything}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <CardHeader className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 rounded-lg bg-orange-500/20 text-orange-400">
                    <Brain size={24} />
                  </div>
                  <CardTitle className="text-white text-xl">Theory of Everything</CardTitle>
                </div>
                <CardDescription className="text-white/80 text-sm leading-relaxed">
                  My comprehensive framework that unifies physics, consciousness, and information theory into a single coherent theory of reality.
                </CardDescription>
              </CardHeader>
              
              <CardContent className="relative z-10">
                <div className="flex items-center text-orange-400 group-hover:text-orange-300 transition-colors duration-300">
                  <span className="text-sm font-medium">Explore Theory</span>
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
                
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-xs bg-orange-500/20 text-orange-300 rounded-full">Physics</span>
                  <span className="px-3 py-1 text-xs bg-red-500/20 text-red-300 rounded-full">Consciousness</span>
                  <span className="px-3 py-1 text-xs bg-yellow-500/20 text-yellow-300 rounded-full">Information Theory</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
        </div>

        {/* Footer text */}
        <div className="text-center mt-8">
          <p className="text-white/70 text-sm drop-shadow-md">
            Both projects represent different aspects of my exploration into AI, consciousness, and the nature of reality
          </p>
        </div>
      </div>
    </div>
  );
};

export default AISelectionPage;
