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
          hoveredElement.closest('button') ||
          hoveredElement.closest('a') ||
          hoveredElement.closest('[role="button"]') ||
          hoveredElement.closest('.cursor-pointer') ||
          hoveredElement.classList.contains('cursor-pointer') ||
          window.getComputedStyle(hoveredElement).cursor === 'pointer' ||
          // Check if any parent element is clickable
          hoveredElement.closest('[onclick]') ||
          hoveredElement.closest('[onmousedown]') ||
          hoveredElement.closest('[onmouseup]');
        
        setIsHovering(!!isClickable);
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
    document.addEventListener('mousemove', updateHoverState); // Check hover on mouse move
    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Clean up event listeners
    return () => {
      document.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mousemove', updateHoverState);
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
      
      {/* Border circle that appears on hover and fills on click */}
      <div
        className={`cursor-border ${isHovering ? 'hovering' : ''} ${isClicking ? 'clicking' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          opacity: isHovering ? 1 : 0,
        }}
      />
    </>
  );
};

export default CustomCursor;