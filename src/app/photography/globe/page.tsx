'use client';

import React, { useState } from 'react';
import GlobeView from '@/components/GlobeView';
import { locations } from '@/data/locations';
import { Location } from '@/data/types';
import { useRouter } from 'next/navigation';

export default function GlobePage() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const router = useRouter();

  const handleBackClick = () => {
    window.history.back();
  };

  const handleLocationClick = (location: Location) => {
    // Handle location selection - could open photo viewer or navigate to location details
    console.log('Location selected:', location);
  };

  const handleSwitchToGallery = () => {
    router.push('/photography/gallery');
  };

  return (
    <div className="min-h-screen">
      <GlobeView 
        locations={locations}
        onLocationClick={handleLocationClick}
        onBackClick={handleBackClick}
        onSwitchToGallery={handleSwitchToGallery}
        isTransitioning={isTransitioning}
      />
    </div>
  );
}
