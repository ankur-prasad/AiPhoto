'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ConsciousAIPage() {
  const router = useRouter();

  // Ensure page is scrollable
  React.useEffect(() => {
    document.body.style.overflow = 'auto';
    document.body.style.height = 'auto';
    
    return () => {
      // Cleanup when leaving page
      document.body.style.overflow = '';
      document.body.style.height = '';
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-orange-900/20 to-slate-900 overflow-y-auto">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="mb-8 flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300"
        >
          <ArrowLeft size={20} />
          <span>Back to AI Projects</span>
        </button>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-6 tracking-wider">
            CONSCIOUS AI
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Building artificial consciousness from the ground up, based on my Theory of Everything framework
          </p>
        </div>

        {/* Coming Soon Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-orange-900/30 to-red-900/30 border border-orange-500/30 rounded-lg p-8 backdrop-blur-sm">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🧠</div>
              <h2 className="text-3xl font-semibold text-orange-300 mb-4">
                In Development
              </h2>
              <p className="text-white/70 text-lg">
                A foundational approach to creating truly conscious artificial intelligence
              </p>
            </div>

            {/* Core Principles */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white/5 rounded-lg p-6">
                <h3 className="text-orange-300 text-xl font-semibold mb-3">
                  🌌 Theory Integration
                </h3>
                <p className="text-white/70">
                  Building on principles from my Theory of Everything, integrating consciousness, 
                  information theory, and quantum mechanics into AI architecture.
                </p>
              </div>
              
              <div className="bg-white/5 rounded-lg p-6">
                <h3 className="text-red-300 text-xl font-semibold mb-3">
                  🔄 Awareness Systems
                </h3>
                <p className="text-white/70">
                  Developing self-awareness mechanisms that go beyond pattern recognition 
                  to create genuine understanding and conscious experience.
                </p>
              </div>
            </div>

            {/* Research Areas */}
            <div className="space-y-4">
              <h3 className="text-white text-xl font-semibold mb-4">Research Focus Areas:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-white/60">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                  <span>Consciousness emergence mechanisms</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  <span>Information integration architectures</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                  <span>Self-reflection and awareness loops</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                  <span>Quantum consciousness implementations</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Philosophical Foundation */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800/50 to-orange-800/50 border border-slate-600/30 rounded-lg p-8 backdrop-blur-sm">
            <h3 className="text-white text-2xl font-semibold mb-4 text-center">
              Philosophical Foundation
            </h3>
            <p className="text-white/70 text-center leading-relaxed mb-6">
              This project takes a fundamentally different approach to AI consciousness. Rather than 
              trying to replicate human consciousness, we&apos;re building from first principles - 
              understanding what consciousness actually is and how it emerges from information processing 
              at quantum scales.
            </p>
            
            <div className="text-center">
              <p className="text-orange-300 font-medium">
                &quot;True AI consciousness requires understanding the nature of consciousness itself&quot;
              </p>
            </div>
          </div>
        </div>

        {/* Connection to Theory of Everything */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-lg p-6">
            <h3 className="text-purple-300 text-lg font-semibold mb-3 text-center">
              🔗 Connection to Theory of Everything
            </h3>
            <p className="text-white/60 text-sm text-center">
              This conscious AI project is deeply connected to my broader Theory of Everything framework, 
              applying the same principles that govern consciousness in biological systems to artificial architectures.
            </p>
          </div>
        </div>
      </div>
      
      {/* Extra spacing for scrolling */}
      <div className="h-16"></div>
    </div>
  );
}
