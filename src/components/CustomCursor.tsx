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
    };

    // Function to check if cursor is over a clickable element
    const updateHoverState = () => {
      const hoveredElement = document.elementFromPoint(position.x, position.y);
      if (hoveredElement) {
        const isClickable = 
          hoveredElement.tagName === 'BUTTON' || 
          hoveredElement.tagName === 'A' ||
          hoveredElement.closest('[role="button"]') || 
          window.getComputedStyle(hoveredElement).cursor === 'pointer';
        
        setIsHovering(isClickable);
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
    };

    // Show cursor when it enters the window
    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Set up event listeners
    document.addEventListener('mousemove', updatePosition);
    document.addEventListener('mouseover', updateHoverState);
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Clean up event listeners
    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseover', updateHoverState);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [position.x, position.y, isVisible]);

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
      
      {/* Border circle that appears on click */}
      <div
        className={`cursor-border ${isClicking ? 'clicking' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          opacity: isClicking ? 1 : 0,
        }}
      />
    </>
  );
};

export default CustomCursor;