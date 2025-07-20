import { gsap } from 'gsap';

// Utility functions for animations using GSAP

export const animatePageTransition = (
  fromElement: HTMLElement | null,
  toElement: HTMLElement | null,
  duration = 1.0
) => {
  if (!fromElement || !toElement) return;
  
  // Fade out current element
  gsap.to(fromElement, {
    opacity: 0,
    y: -20,
    duration: duration / 2,
    ease: 'power2.out',
  });
  
  // Fade in new element
  gsap.fromTo(
    toElement,
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: duration / 2,
      delay: duration / 2,
      ease: 'power2.out',
    }
  );
};

export const animateGlobeZoom = (
  globeRef: React.RefObject<THREE.Group>,
  targetPosition: [number, number],
  duration = 2.0
) => {
  if (!globeRef.current) return;
  
  // This would convert lat/long to 3D position
  // and animate the globe rotation to focus on that point
  
  // Example (pseudocode):
  // const { x, y, z } = convertLatLngToXYZ(targetPosition[0], targetPosition[1]);
  
  // gsap.to(globeRef.current.rotation, {
  //   x: Math.atan2(z, Math.sqrt(x*x + y*y)),
  //   y: Math.atan2(y, x),
  //   duration,
  //   ease: 'power2.inOut'
  // });
};

export const animatePhotoReveal = (
  photoElement: HTMLElement | null,
  duration = 1.0
) => {
  if (!photoElement) return;
  
  gsap.fromTo(
    photoElement,
    { opacity: 0, scale: 0.8 },
    {
      opacity: 1,
      scale: 1,
      duration,
      ease: 'power3.out',
    }
  );
};