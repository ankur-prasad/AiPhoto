'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Grid, Globe, Heart, Layers, ArrowRight } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function PhotographyPage() {
  const router = useRouter();

  const photographyOptions = [
    {
      title: 'Gallery',
      description: 'Browse through my complete collection of photographs in a beautiful grid layout',
      icon: Grid,
      path: '/photography/gallery',
      gradient: 'from-blue-500/20 to-purple-500/20',
      iconColor: 'text-blue-400',
      iconBg: 'bg-blue-500/20'
    },
    {
      title: 'Globe',
      description: 'Explore photos on an interactive 3D globe showing where each shot was taken',
      icon: Globe,
      path: '/photography/globe',
      gradient: 'from-green-500/20 to-blue-500/20',
      iconColor: 'text-green-400',
      iconBg: 'bg-green-500/20'
    },
    {
      title: 'Favorites',
      description: 'View my personally curated selection of favorite photographs',
      icon: Heart,
      path: '/photography/favorites',
      gradient: 'from-red-500/20 to-pink-500/20',
      iconColor: 'text-red-400',
      iconBg: 'bg-red-500/20'
    },
    {
      title: 'Category',
      description: 'Browse photos organized by categories like landscapes, portraits, and more',
      icon: Layers,
      path: '/photography/category',
      gradient: 'from-orange-500/20 to-yellow-500/20',
      iconColor: 'text-orange-400',
      iconBg: 'bg-orange-500/20'
    }
  ];

  return (
    <div className="container mx-auto px-6 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 tracking-wider">
          PHOTOGRAPHY
        </h1>
        <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
          Explore my photography through different viewing experiences - from traditional gallery layouts 
          to interactive globe visualizations
        </p>
      </div>

      {/* Photography Options Grid */}
      <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {photographyOptions.map(({ title, description, icon: Icon, path, gradient, iconColor, iconBg }) => (
          <Card 
            key={path}
            className="group relative overflow-hidden bg-gradient-to-br from-slate-800/90 to-slate-900/90 border-white/30 backdrop-blur-lg hover:border-white/50 transition-all duration-500 cursor-pointer transform hover:scale-105 shadow-2xl"
            onClick={() => router.push(path)}
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
            
            <div className="relative z-10 p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className={`p-4 rounded-xl ${iconBg} ${iconColor}`}>
                  <Icon size={32} />
                </div>
                <h3 className="text-white text-2xl font-semibold">{title}</h3>
              </div>
              
              <p className="text-white/80 text-base leading-relaxed mb-6">
                {description}
              </p>
              
              <div className={`flex items-center ${iconColor} group-hover:text-white transition-colors duration-300`}>
                <span className="text-base font-medium">Explore {title}</span>
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Footer */}
      <div className="text-center mt-16">
        <p className="text-white/60 text-sm">
          Each viewing mode offers a unique way to experience my photography collection
        </p>
      </div>
    </div>
  );
}
