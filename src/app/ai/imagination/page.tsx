'use client';

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AIImaginationPage() {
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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900 overflow-y-auto">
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
            AI IMAGINATION
          </h1>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            Where Language Models collaborate with Diffusion Models to visualize thoughts and ideas in real-time
          </p>
        </div>

        {/* Coming Soon Section */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-lg p-8 backdrop-blur-sm">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎨</div>
              <h2 className="text-3xl font-semibold text-purple-300 mb-4">
                Coming Soon
              </h2>
              <p className="text-white/70 text-lg">
                This revolutionary AI system is currently in development
              </p>
            </div>

            {/* Concept Overview */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white/5 rounded-lg p-6">
                <h3 className="text-purple-300 text-xl font-semibold mb-3">
                  🧠 LLM Integration
                </h3>
                <p className="text-white/70">
                  Advanced language models that understand context, emotions, and abstract concepts 
                  to communicate with visual generation systems.
                </p>
              </div>
              
              <div className="bg-white/5 rounded-lg p-6">
                <h3 className="text-pink-300 text-xl font-semibold mb-3">
                  🎭 Visual Imagination
                </h3>
                <p className="text-white/70">
                  Diffusion models act as the AI&apos;s imagination, creating real-time visualizations 
                  of concepts, emotions, and ideas as they emerge in conversation.
                </p>
              </div>
            </div>

            {/* Features Preview */}
            <div className="space-y-4">
              <h3 className="text-white text-xl font-semibold mb-4">Key Features in Development:</h3>
              <div className="grid md:grid-cols-2 gap-4 text-white/60">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span>Real-time conversation-driven image generation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                  <span>Emotional and contextual understanding</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span>Multi-modal AI communication</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span>Adaptive visual style learning</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Vision */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800/50 to-purple-800/50 border border-slate-600/30 rounded-lg p-8 backdrop-blur-sm">
            <h3 className="text-white text-2xl font-semibold mb-4 text-center">
              Technical Vision
            </h3>
            <p className="text-white/70 text-center leading-relaxed">
              This system will bridge the gap between linguistic and visual intelligence, 
              creating an AI that doesn&apos;t just understand what you&apos;re saying, but can visualize 
              and share its interpretation through generated imagery. It represents a step toward 
              truly multimodal artificial consciousness.
            </p>
          </div>
        </div>
      </div>
      
      {/* Extra spacing for scrolling */}
      <div className="h-16"></div>
    </div>
  );
}
