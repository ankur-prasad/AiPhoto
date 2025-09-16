'use client';

import { DemoOne } from "@/components/ui/infinite-drag-scroll";

interface GalleryViewProps {
  onBackClick?: () => void;
  onSwitchToGlobe?: () => void;
  isTransitioning?: boolean;
}

export default function GalleryView({ onBackClick, onSwitchToGlobe, isTransitioning }: GalleryViewProps) {
  return (
    <div className="relative h-screen w-screen overflow-hidden">
      {/* Draggable Grid */}
      <DemoOne />
    </div>
  );
}