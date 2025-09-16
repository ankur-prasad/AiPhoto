'use client';

import React, { useState } from 'react';
import CategoryView from '@/components/CategoryView';

export default function CategoryPage() {
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleBackClick = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen">
      <CategoryView 
        onBackClick={handleBackClick}
        isTransitioning={isTransitioning}
      />
    </div>
  );
}
