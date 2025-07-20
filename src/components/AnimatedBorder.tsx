"use client";

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';

interface AnimatedBorderProps {
  startSide: 'left' | 'right';
  isActive: boolean;
  reverse?: boolean;
}

const AnimatedBorder: React.FC<AnimatedBorderProps> = ({ startSide, isActive, reverse = false }) => {
  const topBorderRef = useRef<HTMLDivElement>(null);
  const rightBorderRef = useRef<HTMLDivElement>(null);
  const bottomBorderRef = useRef<HTMLDivElement>(null);
  const leftBorderRef = useRef<HTMLDivElement>(null);
  
  // Only render borders on the client
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);
  
  // References for corners
  const topLeftCornerRef = useRef<HTMLDivElement>(null);
  const topRightCornerRef = useRef<HTMLDivElement>(null);
  const bottomLeftCornerRef = useRef<HTMLDivElement>(null);
  const bottomRightCornerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Wait until component is mounted and refs are initialized
    if (!isMounted) return;
    
    // Check if all refs are available
    const allRefsAvailable = 
      topBorderRef.current && 
      rightBorderRef.current && 
      bottomBorderRef.current && 
      leftBorderRef.current &&
      topLeftCornerRef.current &&
      topRightCornerRef.current &&
      bottomLeftCornerRef.current &&
      bottomRightCornerRef.current;
    
    if (!allRefsAvailable) return;
    
    // Get all border and corner elements
    const topBorder = topBorderRef.current;
    const rightBorder = rightBorderRef.current;
    const bottomBorder = bottomBorderRef.current;
    const leftBorder = leftBorderRef.current;
    const topLeftCorner = topLeftCornerRef.current;
    const topRightCorner = topRightCornerRef.current;
    const bottomLeftCorner = bottomLeftCornerRef.current;
    const bottomRightCorner = bottomRightCornerRef.current;
    
    if (isActive && !reverse) {
      // Forward animation
      const tl = gsap.timeline();
      
      // Reset border and corner opacity
      gsap.set([topBorder, rightBorder, bottomBorder, leftBorder], {
        opacity: 0
      });
      gsap.set([topLeftCorner, topRightCorner, bottomLeftCorner, bottomRightCorner], {
        opacity: 0
      });
      
      if (startSide === 'right') {
        // Start from right border
        tl.to(rightBorder, {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.9), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.5,
          backgroundColor: 'rgba(0, 255, 255, 0.3)',
          ease: 'power2.inOut'
        });
        
        // Then animate top and bottom borders
        tl.to([topBorder, bottomBorder], {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.9), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.5,
          backgroundColor: 'rgba(0, 255, 255, 0.3)',
          ease: 'power2.inOut',
          stagger: 0.1
        }, '-=0.25');
        
        // Finally, animate left border
        tl.to(leftBorder, {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.9), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.5,
          backgroundColor: 'rgba(0, 255, 255, 0.3)',
          ease: 'power2.inOut'
        }, '-=0.25');
        
        // Animate corners - first right side corners
        tl.to([topRightCorner, bottomRightCorner], {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.8), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.3,
          ease: 'power2.inOut'
        }, "-=0.4");
        
        // Then left side corners
        tl.to([topLeftCorner, bottomLeftCorner], {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.8), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.3,
          ease: 'power2.inOut'
        }, "-=0.1");
        
      } else {
        // Start from left border
        tl.to(leftBorder, {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.9), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.5,
          backgroundColor: 'rgba(0, 255, 255, 0.3)',
          ease: 'power2.inOut'
        });
        
        // Then animate top and bottom borders
        tl.to([topBorder, bottomBorder], {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.9), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.5,
          backgroundColor: 'rgba(0, 255, 255, 0.3)',
          ease: 'power2.inOut',
          stagger: 0.1
        }, '-=0.25');
        
        // Finally, animate right border
        tl.to(rightBorder, {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.9), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.5,
          backgroundColor: 'rgba(0, 255, 255, 0.3)',
          ease: 'power2.inOut'
        }, '-=0.25');
        
        // Animate corners - first left side corners
        tl.to([topLeftCorner, bottomLeftCorner], {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.8), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.3,
          ease: 'power2.inOut'
        }, "-=0.4");
        
        // Then right side corners
        tl.to([topRightCorner, bottomRightCorner], {
          opacity: 1,
          boxShadow: '0 0 15px rgba(0, 255, 255, 0.8), 0 0 30px rgba(0, 255, 255, 0.6)',
          duration: 0.3,
          ease: 'power2.inOut'
        }, "-=0.1");
      }
      
      // Set static glow effect for borders
      tl.to([topBorder, rightBorder, bottomBorder, leftBorder], {
        boxShadow: '0 0 15px rgba(0, 255, 255, 0.8), 0 0 30px rgba(0, 255, 255, 0.6)',
        backgroundColor: 'rgba(0, 255, 255, 0.5)',
        duration: 0.5,
        ease: 'power1.inOut'
      });
      
    } else if (isActive && reverse) {
      // Reverse animation - animate in reverse order
      const tl = gsap.timeline();
      
      if (startSide === 'right') {
        // Reverse of right start: left corner -> left border -> top/bottom -> right corner -> right border
        tl.to([topLeftCorner, bottomLeftCorner], {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.inOut'
        });
        
        tl.to(leftBorder, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut'
        }, '-=0.1');
        
        tl.to([topBorder, bottomBorder], {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut',
          stagger: 0.1
        }, '-=0.25');
        
        tl.to([topRightCorner, bottomRightCorner], {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.inOut'
        }, '-=0.1');
        
        tl.to(rightBorder, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut'
        }, '-=0.1');
        
      } else {
        // Reverse of left start: right corner -> right border -> top/bottom -> left corner -> left border
        tl.to([topRightCorner, bottomRightCorner], {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.inOut'
        });
        
        tl.to(rightBorder, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut'
        }, '-=0.1');
        
        tl.to([topBorder, bottomBorder], {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut',
          stagger: 0.1
        }, '-=0.25');
        
        tl.to([topLeftCorner, bottomLeftCorner], {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.inOut'
        }, '-=0.1');
        
        tl.to(leftBorder, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut'
        }, '-=0.1');
      }
      
    } else if (!isActive && !reverse) {
      // Simple fade out when not active and not reverse
      gsap.to([
        topBorder, rightBorder, bottomBorder, leftBorder,
        topLeftCorner, topRightCorner, bottomLeftCorner, bottomRightCorner
      ], {
        opacity: 0,
        duration: 0.3
      });
    }
  }, [isActive, startSide, reverse, isMounted]);
  
  if (!isMounted) {
    return null; // Return nothing during SSR
  }
  
  return (
    <div className="animated-border-container">
      {/* Main borders with concave corners */}
      <div 
        ref={topBorderRef} 
        className="animated-border top"
        style={{ 
          height: '6px'
        }}
      ></div>
      <div 
        ref={rightBorderRef} 
        className="animated-border right"
        style={{ 
          width: '6px'
        }}
      ></div>
      <div 
        ref={bottomBorderRef} 
        className="animated-border bottom"
        style={{ 
          height: '6px'
        }}
      ></div>
      <div 
        ref={leftBorderRef} 
        className="animated-border left"
        style={{ 
          width: '6px'
        }}
      ></div>
      
      {/* Concave corner elements that only appear when borders are active */}
      <div 
        ref={topLeftCornerRef} 
        className="animated-border-concave-corner top-left" 
        style={{ opacity: 0 }}
      ></div>
      <div 
        ref={topRightCornerRef} 
        className="animated-border-concave-corner top-right" 
        style={{ opacity: 0 }}
      ></div>
      <div 
        ref={bottomLeftCornerRef} 
        className="animated-border-concave-corner bottom-left" 
        style={{ opacity: 0 }}
      ></div>
      <div 
        ref={bottomRightCornerRef} 
        className="animated-border-concave-corner bottom-right" 
        style={{ opacity: 0 }}
      ></div>
    </div>
  );
};

export default AnimatedBorder;