'use client';

import React, { useState } from 'react';
import FavoritesView from '@/components/FavoritesView';

export default function FavoritesPage() {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleBackClick = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen">
      <FavoritesView 
        onBackClick={handleBackClick}
        isTransitioning={isTransitioning}
      />
    </div>
  );
}
