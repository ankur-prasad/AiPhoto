"use client";

import React from 'react';
import { Globe, Grid3X3, ChevronLeft, Star, Layers } from 'lucide-react';
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ViewSelectionProps {
  onSelectGallery: () => void;
  onSelectGlobe: () => void;
  onSelectFavorites: () => void;
  onSelectCategory: () => void;
  onBackClick: () => void;
  isTransitioning: boolean;
}

const ViewSelection: React.FC<ViewSelectionProps> = ({ 
  onSelectGallery, 
  onSelectGlobe,
  onSelectFavorites,
  onSelectCategory,
  onBackClick,
  isTransitioning 
}) => {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Frame border with glowing effect */}
      <div className="absolute inset-4 rounded-[1.5rem] border-[0.75px] border-stone-300/30 p-1">
        <GlowingEffect
          spread={80}
          glow={true}
          disabled={false}
          proximity={100}
          inactiveZone={0.01}
          borderWidth={4}
        />
        <div className="relative h-full w-full rounded-[inherit] border-[0.75px] bg-stone-100/5 backdrop-blur-md overflow-hidden">
          <div className={`h-full w-full flex flex-col transition-opacity duration-1000 ${isTransitioning ? 'opacity-0' : 'opacity-100'} relative`}>
            
            {/* Header */}
            <div className="py-6 px-10 flex items-center justify-between">
              <div className="flex items-center space-x-6">
                {/* Back Arrow Button */}
                <div className="relative">
                  <button
                    onClick={onBackClick}
                    className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-200 group"
                  >
                    <GlowingEffect
                      spread={40}
                      glow={true}
                      disabled={false}
                      proximity={64}
                      inactiveZone={0.01}
                      borderWidth={4}
                    />
                    <ChevronLeft size={20} className="text-white group-hover:scale-110 transition-transform duration-200" />
                  </button>
                </div>
                
                <div>
                  <h1 className="text-5xl font-bold text-white tracking-wider">PHOTOGRAPHY</h1>
                  <p className="text-white/60 mt-2 tracking-wide">Select your preferred viewing experience</p>
                </div>
              </div>
            </div>
      
      {/* View Selection with Card Variants */}
      <div className="flex-1 flex items-center justify-center px-10">
        <div className="w-full max-w-6xl">
          <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-2 lg:gap-6 xl:max-h-[34rem]">
            <CardGridItem
              area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/7]"
              icon={<Grid3X3 className="h-5 w-5" />}
              title="Gallery View"
              description="Browse photos in a traditional gallery layout with detailed information and descriptions."
              onClick={onSelectGallery}
              variant="corners"
            />
            <CardGridItem
              area="md:[grid-area:1/7/2/13] xl:[grid-area:1/7/2/13]"
              icon={<Globe className="h-5 w-5" />}
              title="Globe View"
              description="Explore photos geographically on an interactive 3D globe with location markers."
              onClick={onSelectGlobe}
              variant="corners"
            />
            <CardGridItem
              area="md:[grid-area:2/1/3/7] xl:[grid-area:2/1/3/7]"
              icon={<Star className="h-5 w-5" />}
              title="My Favorites"
              description="A curated collection of my most cherished photographs and personal highlights."
              onClick={onSelectFavorites}
              variant="corners"
            />
            <CardGridItem
              area="md:[grid-area:2/7/3/13] xl:[grid-area:2/7/3/13]"
              icon={<Layers className="h-5 w-5" />}
              title="By Category"
              description="Explore photographs organized by themes, subjects, and artistic approaches."
              onClick={onSelectCategory}
              variant="corners"
            />
          </ul>
        </div>
      </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface CardGridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: React.ReactNode;
  onClick: () => void;
  variant: "plus" | "corners" | "neubrutalism" | "lifted";
}

const CardGridItem = ({ area, icon, title, description, onClick, variant }: CardGridItemProps) => {
  return (
    <li className={cn("min-h-[16rem] list-none cursor-pointer", area)} onClick={onClick}>
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-stone-300/30 p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect
          spread={60}
          glow={true}
          disabled={false}
          proximity={80}
          inactiveZone={0.01}
          borderWidth={4}
        />
        <div className="relative h-full overflow-hidden rounded-xl">
          <Card 
            variant={variant}
            className="h-full bg-stone-100/10 backdrop-blur-md hover:bg-stone-100/20 transition-all duration-300 group border-stone-300/30"
          >
            <div className="relative flex h-full flex-col justify-between gap-6 p-6">
              <div className="relative flex flex-1 flex-col justify-between gap-3">
                <div className="w-fit rounded-lg border-[0.75px] border-stone-300/30 bg-stone-200/20 p-3">
                  <div className="text-teal-300 group-hover:text-teal-200 transition-colors">
                    {icon}
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-white">
                    {title}
                  </h3>
                  <h2 className="[&_b]:md:font-semibold [&_strong]:md:font-semibold font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-white/60">
                    {description}
                  </h2>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </li>
  );
};

export default ViewSelection;