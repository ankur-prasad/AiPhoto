'use client';

import React, { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap } from 'gsap';

interface NavigationDividerProps {
  isNavOpen: boolean;
  onToggle: () => void;
  onGoHome: () => void;
  onGoPhotography: () => void;
  onGoAI: () => void;
  onGoTheoryOfEverything: () => void;
  hideLandingText: boolean;
  isLeftHovered: boolean;
  isRightHovered: boolean;
}

export interface NavigationDividerRef {
  getDividerRef: () => HTMLDivElement | null;
  getNavGlowRef: () => HTMLDivElement | null;
  getNavButtonRef: () => HTMLButtonElement | null;
}

const NavigationDivider = forwardRef<NavigationDividerRef, NavigationDividerProps>(({
  isNavOpen,
  onToggle,
  onGoHome,
  onGoPhotography,
  onGoAI,
  onGoTheoryOfEverything,
  hideLandingText,
  isLeftHovered,
  isRightHovered
}, ref) => {
  const dividerRef = useRef<HTMLDivElement>(null);
  const navGlowRef = useRef<HTMLDivElement>(null);
  const navButtonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const menuItemsRef = useRef<HTMLDivElement>(null);

  // Expose refs to parent component
  useImperativeHandle(ref, () => ({
    getDividerRef: () => dividerRef.current,
    getNavGlowRef: () => navGlowRef.current,
    getNavButtonRef: () => navButtonRef.current,
  }));

  // Handle navigation overlay animations
  useEffect(() => {
    if (!overlayRef.current || !menuItemsRef.current) return;

    if (isNavOpen) {
      // Delay the overlay appearance until after divider starts expanding (0.7s delay to match LandingPage)
      gsap.set(overlayRef.current, { display: 'block', opacity: 0 });
      
      // Show overlay when divider has expanded to about 75% (1.3s total time)
      gsap.to(overlayRef.current, {
        opacity: 1,
        backdropFilter: 'blur(8px)',
        duration: 0.4,
        delay: 1.3, // Wait for divider to be 75% expanded
        ease: 'power2.out'
      });

      // Animate menu items in one by one, starting after overlay appears
      gsap.set(menuItemsRef.current.children, { 
        opacity: 0, 
        y: 30,
        scale: 0.8,
        backgroundColor: 'transparent',
        borderColor: 'transparent'
      });
      
      gsap.to(menuItemsRef.current.children, {
        opacity: 1,
        y: 0,
        scale: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderColor: 'rgba(255, 255, 255, 0.3)',
        duration: 0.4,
        stagger: 0.15, // Slower stagger for more noticeable one-by-one effect
        delay: 1.8, // Wait for overlay to be well visible
        ease: 'back.out(1.7)'
      });
    } else {
      // Closing animation - faster exit
      gsap.to(overlayRef.current, {
        opacity: 0,
        backdropFilter: 'blur(0px)',
        duration: 0.3,
        ease: 'power2.in',
        onComplete: () => {
          if (overlayRef.current) {
            gsap.set(overlayRef.current, { display: 'none' });
          }
        }
      });

      // Animate menu items out quickly
      if (menuItemsRef.current && menuItemsRef.current.children.length > 0) {
        gsap.to(menuItemsRef.current.children, {
          opacity: 0,
          y: -20,
          scale: 0.9,
          duration: 0.2,
          stagger: 0.05,
          ease: 'power2.in'
        });
      }
    }
  }, [isNavOpen]);

  const handleNavigation = (navigationFn: () => void) => {
    // Close menu with animation first
    onToggle();
    
    // Then navigate after a short delay to allow close animation
    setTimeout(() => {
      navigationFn();
    }, 100);
  };

  return (
    <>
      {/* Center Divider - Visible on landing page */}
      <div 
        ref={dividerRef}
        className="bg-gradient-to-b from-transparent via-white/30 to-transparent backdrop-blur-sm absolute left-1/2 -translate-x-1/2 top-0 bottom-0 divider-glow transition-opacity z-20"
        style={{ 
          width: '8px',
          willChange: 'width',
          opacity: 1,
          animation: 'dividerGlow 3s infinite ease-in-out'
        }}
      >
        <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
        
        {/* DISCOVER text centered on divider */}
        <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 text-center transition-all duration-500 ${
          hideLandingText ? 'opacity-0' : 
          (isLeftHovered || isRightHovered) ? 'opacity-0' : 'opacity-100'
        } z-15`}
        style={{ marginTop: '-80px' }}
        >
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/70 tracking-wider whitespace-nowrap">DISCOVER</p>
        </div>
        
        {/* Nav button glow effect */}
        <div 
          ref={navGlowRef}
          className="absolute left-1/2 transform -translate-x-1/2 opacity-0 pointer-events-none"
          style={{
            width: '8px',
            height: '20px',
            top: '48px',
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), rgba(0,0,0,0.4), rgba(0,0,0,0.8))',
            boxShadow: '0 0 20px rgba(0,0,0,0.8), inset 0 0 10px rgba(0,0,0,0.6)'
          }}
        />
        
        {/* Nav button */}
        <button
          ref={navButtonRef}
          onClick={onToggle}
          className={`absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-12 w-12 h-12 flex items-center justify-center hover:scale-110 transition-all duration-300 cursor-pointer ${
            isNavOpen ? 'z-60' : 'z-30'
          }`}
          aria-label="Navigation Menu"
        >
          {/* Menu icon - visible when closed */}
          <Menu 
            size={24} 
            className={`text-white absolute transition-all duration-300 ${
              isNavOpen ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'
            }`} 
            strokeWidth={1.5} 
          />
          {/* X icon - visible when open */}
          <X 
            size={24} 
            className={`text-white absolute transition-all duration-300 ${
              isNavOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 rotate-90 scale-0'
            }`} 
            strokeWidth={1.5} 
          />
        </button>
      </div>

      {/* Navigation Overlay */}
      <div
        ref={overlayRef}
        className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-lg hidden"
        style={{ display: 'none' }}
      >
        {/* Close overlay when clicking background */}
        <div 
          className="absolute inset-0"
          onClick={onToggle}
        />
        
        {/* Menu Items Container */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div 
            ref={menuItemsRef}
            className="flex flex-col space-y-6 text-white pointer-events-auto"
          >
            <button
              onClick={() => handleNavigation(onGoHome)}
              className="px-12 py-4 text-2xl font-semibold text-white hover:bg-white hover:text-black rounded-xl transition-all duration-300 hover:border-white hover:scale-105 backdrop-blur-sm"
              style={{ backgroundColor: 'transparent', borderColor: 'transparent', border: '1px solid transparent' }}
            >
              🏠 Home
            </button>
            
            <button
              onClick={() => handleNavigation(onGoPhotography)}
              className="px-12 py-4 text-2xl font-semibold text-white hover:bg-white hover:text-black rounded-xl transition-all duration-300 hover:border-white hover:scale-105 backdrop-blur-sm"
              style={{ backgroundColor: 'transparent', borderColor: 'transparent', border: '1px solid transparent' }}
            >
              📸 Photography
            </button>
            
            <button
              onClick={() => handleNavigation(onGoAI)}
              className="px-12 py-4 text-2xl font-semibold text-white hover:bg-white hover:text-black rounded-xl transition-all duration-300 hover:border-white hover:scale-105 backdrop-blur-sm"
              style={{ backgroundColor: 'transparent', borderColor: 'transparent', border: '1px solid transparent' }}
            >
              🤖 AI Projects
            </button>
            
            <button
              onClick={() => handleNavigation(onGoTheoryOfEverything)}
              className="px-12 py-4 text-2xl font-semibold text-white hover:bg-white hover:text-black rounded-xl transition-all duration-300 hover:border-white hover:scale-105 backdrop-blur-sm"
              style={{ backgroundColor: 'transparent', borderColor: 'transparent', border: '1px solid transparent' }}
            >
              🌌 Theory of Everything
            </button>
          </div>
        </div>
      </div>
    </>
  );
});

NavigationDivider.displayName = 'NavigationDivider';

export default NavigationDivider;
