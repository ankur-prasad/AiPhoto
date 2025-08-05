import { useState } from 'react';
import { Photo } from '@/data/types';

// This hook would manage photo transition animations
export const usePhotoTransition = () => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState<Photo | null>(null);
  
  const transitionToPhoto = (photo: Photo) => {
    setIsTransitioning(true);
    
    // Simulate a transition effect
    setTimeout(() => {
      setCurrentPhoto(photo);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 500);
    }, 1000);
  };
  
  const closePhoto = () => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentPhoto(null);
      setIsTransitioning(false);
    }, 500);
  };
  
  return {
    currentPhoto,
    isTransitioning,
    transitionToPhoto,
    closePhoto
  };
};