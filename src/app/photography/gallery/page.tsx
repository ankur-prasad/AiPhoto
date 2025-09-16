'use client';

import React from 'react';
import GalleryView from '@/components/GalleryView';

export default function GalleryPage() {
  const handleBackClick = () => {
    // Browser back navigation is handled by the layout
    window.history.back();
  };

  return (
    <div className="min-h-screen">
      <GalleryView onBackClick={handleBackClick} />
    </div>
  );
}
