'use client';

import { Suspense, lazy, useEffect } from 'react';
const Spline = lazy(() => import('@splinetool/react-spline'));

interface InteractiveRobotSplineProps {
  scene: string;
  className?: string;
}

export function InteractiveRobotSpline({ scene, className }: InteractiveRobotSplineProps) {
  useEffect(() => {
    const removeWatermark = () => {
      // Remove watermark elements by various selectors
      const selectors = [
        '[data-spline-watermark]',
        '.spline-watermark',
        'div[style*="position: absolute"][style*="bottom"][style*="right"]',
        'div[title*="Built with Spline"]',
        'div[style*="Built with Spline"]',
        'a[href*="spline.design"]',
        'div[style*="z-index: 999999"]',
        'div[style*="pointer-events: auto"][style*="position: absolute"]'
      ];

      selectors.forEach(selector => {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          if (el.textContent?.includes('Built with Spline') || 
              el.innerHTML?.includes('Built with Spline') ||
              el.getAttribute('title')?.includes('Built with Spline')) {
            (el as HTMLElement).style.display = 'none';
            (el as HTMLElement).style.visibility = 'hidden';
            (el as HTMLElement).style.opacity = '0';
            el.remove();
          }
        });
      });
    };

    // Run immediately
    removeWatermark();

    // Run periodically to catch dynamically added watermarks
    const interval = setInterval(removeWatermark, 1000);

    // Also run on any DOM mutations
    const observer = new MutationObserver(removeWatermark);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class', 'title']
    });

    return () => {
      clearInterval(interval);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative w-full h-full spline-container">
      <Suspense
        fallback={
          <div className={`w-full h-full flex items-center justify-center bg-gray-900 text-white ${className}`}>
            <svg className="animate-spin h-5 w-5 text-white mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l2-2.647z"></path>
            </svg>
          </div>
        }
      >
        <Spline
          scene={scene}
          className={className} 
        />
      </Suspense>
    </div>
  );
}
