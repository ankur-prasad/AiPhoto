'use client';

import { ArrowLeft } from 'lucide-react';
import { DemoOne } from "@/components/ui/infinite-drag-scroll";

interface GalleryViewProps {
  onBackClick?: () => void;
  onSwitchToGlobe?: () => void;
  isTransitioning?: boolean;
}

export default function GalleryView({ onBackClick, onSwitchToGlobe, isTransitioning }: GalleryViewProps) {
  return (
    <div className="relative h-screen w-screen">
      {/* Back Button */}
      <div className="absolute top-6 left-6 z-50">
        <button
          onClick={onBackClick}
          className="p-3 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/50 transition-all duration-300 text-white cursor-pointer border border-white/20"
        >
          <ArrowLeft size={20} />
        </button>
      </div>
      
      {/* Draggable Grid */}
      <DemoOne />
    </div>
  );
}