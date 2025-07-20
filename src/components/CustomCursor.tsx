"use client";

import React, { useState, useEffect } from 'react';

const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    // Function to update cursor position
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
      
      // Check hover state on every mouse move for better responsiveness
      const hoveredElement = document.elementFromPoint(e.clientX, e.clientY);
      if (hoveredElement) {
        // More comprehensive clickable element detection
        const isClickable = 
          hoveredElement.tagName === 'BUTTON' || 
          hoveredElement.tagName === 'A' ||
          hoveredElement.closest('button') ||
          hoveredElement.closest('a') ||
          hoveredElement.closest('[role="button"]') ||
          hoveredElement.classList.contains('cursor-pointer') ||
          hoveredElement.closest('.cursor-pointer') ||
          (hoveredElement as HTMLElement).onclick !== null ||
          hoveredElement.hasAttribute('onclick') ||
          // Check parent elements for click handlers
          hoveredElement.parentElement?.classList.contains('cursor-pointer') ||
          // Check if any parent has click handlers
          (function checkParentClick(el: Element | null): boolean {
            if (!el || el === document.body) return false;
            if ((el as HTMLElement).onclick !== null) return true;
            if (el.hasAttribute('onclick')) return true;
            if (el.classList.contains('cursor-pointer')) return true;
            return checkParentClick(el.parentElement);
          })(hoveredElement) ||
          window.getComputedStyle(hoveredElement).cursor === 'pointer';
        
        setIsHovering(!!isClickable);
      } else {
        setIsHovering(false);
      }
    };

    // Handle mouse click
    const handleMouseDown = () => {
      setIsClicking(true);
    };

    // Handle mouse release
    const handleMouseUp = () => {
      setIsClicking(false);
    };

    // Hide cursor when it leaves the window
    const handleMouseLeave = () => {
      setIsVisible(false);
      setIsHovering(false);
    };

    // Show cursor when it enters the window
    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Set up event listeners
    document.addEventListener('mousemove', updatePosition);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Clean up event listeners
    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  return (
    <>
      {/* Main cursor dot */}
      <div
        className={`cursor-dot ${isHovering ? 'hovering' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          opacity: isVisible ? 1 : 0,
        }}
      />
      
      {/* Border circle that appears on hover and fills on click */}
      <div
        className={`cursor-border ${isHovering ? 'hovering' : ''} ${isClicking ? 'clicking' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          opacity: (isHovering || isClicking) ? 1 : 0,
        }}
      />
    </>
  );
};

export default CustomCursor;