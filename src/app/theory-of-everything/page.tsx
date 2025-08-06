'use client';

import React from 'react';
import { TheoryOfEverythingVisualization } from '../../components/TheoryOfEverythingVisualization';

export default function TheoryOfEverythingPage() {
  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-4">
            Theory of Everything
          </h1>
          <p className="text-white/80 text-lg max-w-4xl mx-auto">
            An interactive exploration of reality across all scales - from quantum particles 
            to cosmic consciousness. Navigate through the layers of existence and discover 
            the connections that bridge matter, energy, and awareness.
          </p>
          <div className="mt-4 text-white/60 text-sm">
            Inspired by the Gateway Process and your personal insights into consciousness
          </div>
        </div>

        {/* Gateway Process Context */}
        <div className="mb-8 bg-purple-900/20 border border-purple-500/30 rounded-lg p-6 max-w-4xl mx-auto">
          <h2 className="text-purple-300 text-xl font-semibold mb-3">
            🌌 Gateway Process Integration
          </h2>
          <div className="text-purple-200 text-sm space-y-2">
            <p>
              This visualization incorporates insights from the CIA&apos;s Gateway Process research 
              into consciousness and reality perception, combined with your personal mind map 
              of 351 concepts spanning quantum physics to cosmic awareness.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <strong>Your Mind Map 1:</strong> 228 concepts on consciousness, awareness, 
                and the mind-body connection
              </div>
              <div>
                <strong>Your Mind Map 2:</strong> 123 entries mapping the scale hierarchy 
                from quantum particles to the observable universe
              </div>
            </div>
          </div>
        </div>

        {/* Main Visualization */}
        <div className="w-full h-[800px] border border-white/20 rounded-lg overflow-hidden">
          <TheoryOfEverythingVisualization 
            width={1200} 
            height={800}
            initialScale={4} // Start with consciousness layer
          />
        </div>

        {/* Instructions */}
        <div className="mt-8 bg-white/5 rounded-lg p-6 max-w-4xl mx-auto">
          <h3 className="text-white text-lg font-semibold mb-4">How to Navigate</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white/80 text-sm">
            <div>
              <h4 className="font-medium mb-2">🎯 Scale Navigation</h4>
              <ul className="space-y-1 text-white/60">
                <li>• Use the left panel to jump between reality layers</li>
                <li>• Each layer shows different concepts and connections</li>
                <li>• Zoom from quantum particles to cosmic consciousness</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">🔗 Interaction</h4>
              <ul className="space-y-1 text-white/60">
                <li>• Click nodes to see detailed information</li>
                <li>• Drag nodes to explore force relationships</li>
                <li>• Look for 🌌 symbols marking Gateway Process concepts</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">🌈 Connection Types</h4>
              <ul className="space-y-1 text-white/60">
                <li>• Green: Emergence (simple → complex)</li>
                <li>• Orange: Composition (parts → whole)</li>
                <li>• Yellow: Consciousness bridges</li>
                <li>• Purple: Gateway Process techniques</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">🎨 Personal Insights</h4>
              <ul className="space-y-1 text-white/60">
                <li>• Larger nodes contain your unique insights</li>
                <li>• Sports mentality applied to consciousness</li>
                <li>• Mind-body control techniques</li>
                <li>• Your theory of open individualism</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Future Development */}
        <div className="mt-8 bg-blue-900/20 border border-blue-500/30 rounded-lg p-6 max-w-4xl mx-auto">
          <h3 className="text-blue-300 text-lg font-semibold mb-3">
            🚀 Next Phase: Wikidata Integration
          </h3>
          <div className="text-blue-200 text-sm space-y-2">
            <p>
              The next phase will integrate the complete Wikidata ontology (100M+ entities) 
              to expand each concept with rich, interconnected knowledge from human civilization.
            </p>
            <div className="mt-3 text-blue-300 text-xs">
              • Dynamic concept expansion • SPARQL endpoint queries • Free-tier architecture • IndexedDB caching
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
