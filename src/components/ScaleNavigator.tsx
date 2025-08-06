'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { theoryOfEverythingData, ToENode } from '../data/theoryOfEverything';

interface ScaleNavigatorProps {
  currentScale: number;
  onScaleChange: (scale: number) => void;
  selectedNode?: ToENode | null;
}

export const ScaleNavigator: React.FC<ScaleNavigatorProps> = ({
  currentScale,
  onScaleChange,
  selectedNode
}) => {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleScaleTransition = async (newScale: number) => {
    setIsTransitioning(true);
    
    // Smooth transition effect
    await new Promise(resolve => setTimeout(resolve, 500));
    onScaleChange(newScale);
    setIsTransitioning(false);
  };

  const getScaleDescription = (scale: number) => {
    const layer = theoryOfEverythingData.layers[scale];
    return layer ? layer.description : '';
  };

  const getNodesAtScale = (scale: number) => {
    return theoryOfEverythingData.nodes.filter(node => node.layer === scale);
  };

  return (
    <div className="fixed left-4 top-1/2 transform -translate-y-1/2 z-40">
      <div className="bg-black/80 backdrop-blur-md rounded-lg p-4 border border-white/20">
        <h3 className="text-white text-sm font-semibold mb-4">Reality Scales</h3>
        
        {/* Scale Navigation */}
        <div className="space-y-2">
          {Object.entries(theoryOfEverythingData.layers).map(([scale, layer]) => {
            const scaleNum = parseInt(scale);
            const isActive = currentScale === scaleNum;
            const nodeCount = getNodesAtScale(scaleNum).length;
            
            return (
              <motion.button
                key={scale}
                onClick={() => handleScaleTransition(scaleNum)}
                className={`
                  w-full text-left p-2 rounded-md border transition-all duration-200
                  ${isActive 
                    ? 'border-white/40 bg-white/10' 
                    : 'border-white/10 hover:border-white/20 hover:bg-white/5'
                  }
                `}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isTransitioning}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div 
                      className="w-3 h-3 rounded-full mb-1"
                      style={{ backgroundColor: layer.color }}
                    />
                    <div className="text-white text-xs font-medium">
                      {layer.name}
                    </div>
                    <div className="text-white/60 text-xs">
                      {nodeCount} concepts
                    </div>
                  </div>
                  
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-white/80 text-xs"
                    >
                      ●
                    </motion.div>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Gateway Process Indicator */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="text-white/80 text-xs font-medium mb-2">
            🌌 Gateway Process
          </div>
          <div className="text-white/60 text-xs">
            Consciousness-bridging techniques for non-linear exploration
          </div>
        </div>

        {/* Current Scale Info */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScale}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 pt-4 border-t border-white/10"
          >
            <div className="text-white/80 text-xs font-medium">
              Layer {currentScale}: {theoryOfEverythingData.layers[currentScale]?.name}
            </div>
            <div className="text-white/60 text-xs mt-1">
              {getScaleDescription(currentScale)}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Transition Indicator */}
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-center"
          >
            <div className="text-white/60 text-xs">
              Transitioning scales...
            </div>
            <motion.div
              className="w-full h-0.5 bg-white/20 rounded mt-2 overflow-hidden"
            >
              <motion.div
                className="h-full bg-white/60 rounded"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.5 }}
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};
