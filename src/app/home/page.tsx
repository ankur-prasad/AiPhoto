'use client';

import React, { useState } from 'react';
import LandingPage from '@/components/LandingPage';
import { useRouter } from 'next/navigation';

export default function HomePage() {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const router = useRouter();

  const handleEnterGlobe = () => {
    setIsTransitioning(true);
    router.push('/photography');
  };

  const handleAIClick = () => {
    setIsTransitioning(true);
    router.push('/ai');
  };

  return (
    <div className="h-screen w-full overflow-hidden bg-slate-900 relative">
      <LandingPage
        onEnterGlobe={handleEnterGlobe}
        onAIClick={handleAIClick}
        isTransitioning={isTransitioning}
      />
    </div>
  );
}
