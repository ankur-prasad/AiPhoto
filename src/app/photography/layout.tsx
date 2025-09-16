'use client';

import React from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { ArrowLeft, Grid, Globe, Heart, Layers } from 'lucide-react';

interface PhotographyLayoutProps {
  children: React.ReactNode;
}

export default function PhotographyLayout({ children }: PhotographyLayoutProps) {
  const router = useRouter();
  const pathname = usePathname();

  const navigationItems = [
    {
      label: 'Gallery',
      path: '/photography/gallery',
      icon: Grid,
      description: 'Browse all photos'
    },
    {
      label: 'Globe',
      path: '/photography/globe',
      icon: Globe,
      description: '3D location view'
    },
    {
      label: 'Favorites',
      path: '/photography/favorites',
      icon: Heart,
      description: 'Favorite shots'
    },
    {
      label: 'Category',
      path: '/photography/category',
      icon: Layers,
      description: 'Browse by category'
    }
  ];

  const handleBack = () => {
    router.back();
  };

  const isActive = (path: string) => pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900/20 to-slate-900">
      {/* Photography Header */}
      <header className="sticky top-0 z-50 bg-black/30 backdrop-blur-lg border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Back Button */}
            <button
              onClick={handleBack}
              className="flex items-center space-x-2 text-white/70 hover:text-white transition-colors duration-300"
            >
              <ArrowLeft size={20} />
              <span>Back</span>
            </button>

            {/* Photography Title */}
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white tracking-wider">
                PHOTOGRAPHY
              </h1>
            </div>

            {/* Navigation Menu */}
            <nav className="flex items-center space-x-1">
              {navigationItems.map(({ label, path, icon: Icon, description }) => (
                <button
                  key={path}
                  onClick={() => router.push(path)}
                  className={`
                    flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300
                    ${isActive(path)
                      ? 'bg-white/20 text-white shadow-lg'
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                    }
                  `}
                  title={description}
                >
                  <Icon size={18} />
                  <span className="text-sm font-medium">{label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Page Content with Smooth Transitions */}
      <main className="relative">
        <div className="transition-opacity duration-500 ease-out">
          {children}
        </div>
      </main>
    </div>
  );
}
