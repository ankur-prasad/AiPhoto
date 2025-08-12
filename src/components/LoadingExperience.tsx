'use client'

import { SpiralAnimation } from "@/components/ui/spiral-animation"
import { ThanosSnapEffect } from "@/components/ui/thanos-snap-effect"
import { DynamicMagnetLines } from './DynamicMagnetLines'
import CustomCursor from './CustomCursor'
import { useState, useEffect, useCallback, useRef } from 'react'

interface LoadingExperienceProps {
  onLoadingComplete: () => void
  onLoadingExit: () => void
}

const LoadingExperience: React.FC<LoadingExperienceProps> = ({ 
  onLoadingComplete,
  onLoadingExit
}) => {
  const [enterVisible, setEnterVisible] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [triggerZoom, setTriggerZoom] = useState(false)
  const [enterButtonClicked, setEnterButtonClicked] = useState(false)
  const [textAnimationPhase, setTextAnimationPhase] = useState(0)
  const [isInteractive, setIsInteractive] = useState(false)
  const [hasMovedMouse, setHasMovedMouse] = useState(false)
  const [showFinalFrame, setShowFinalFrame] = useState(false)
  const [showMagnetLines, setShowMagnetLines] = useState(false)
  const [magnetLinesCenter, setMagnetLinesCenter] = useState({ x: 50, y: 50 })
  const enterButtonRef = useRef<HTMLDivElement>(null)
  
  // Sequential text animation effect
  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = []
    
    // Start text animations after a brief delay
    timeouts.push(setTimeout(() => setTextAnimationPhase(1), 500)) // "WELCOME TO"
    timeouts.push(setTimeout(() => setTextAnimationPhase(2), 1000)) // "ANKUR"
    timeouts.push(setTimeout(() => setTextAnimationPhase(3), 1500)) // "PRASAD"
    timeouts.push(setTimeout(() => setTextAnimationPhase(4), 2000)) // "WEBSITE"
    timeouts.push(setTimeout(() => setTextAnimationPhase(5), 2500)) // "PORTFOLIO"
    
    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout))
    }
  }, [])

  // Handle when animation becomes interactive (dots pause and become mouse-responsive)
  const handleInteractive = useCallback(() => {
    setIsInteractive(true)
    // Don't show enter button immediately - wait for mouse movement
  }, [])

  // Track mouse movement to show enter button
  useEffect(() => {
    if (!isInteractive) return

    const handleMouseMove = () => {
      if (!hasMovedMouse) {
        setHasMovedMouse(true)
        // Small delay before showing enter button for smoothness
        setTimeout(() => {
          setEnterVisible(true)
        }, 500)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [isInteractive, hasMovedMouse])
  
  // Handle loading completion
  const handleEnter = useCallback(() => {
    if (enterButtonClicked) return // Prevent multiple clicks
    
    // Capture Enter button position for magnetic lines animation center
    if (enterButtonRef.current) {
      const rect = enterButtonRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const xPercent = (centerX / window.innerWidth) * 100
      const yPercent = (centerY / window.innerHeight) * 100
      setMagnetLinesCenter({ x: xPercent, y: yPercent })
    }
    
    setEnterButtonClicked(true)
    setTriggerZoom(true)
    
    // Start magnetic lines animation during the divider shrinking phase
    // 3s zoom + 1.5s expand = 4.5s, then start magnetic lines during shrink phase
    setTimeout(() => {
      setShowMagnetLines(true)
    }, 4500)
    
    // Wait for zoom animation + longer dot-to-divider animation to complete
    // 3s zoom + 3s dot-to-divider animation (1.5s expand + 1.5s shrink)
    setTimeout(() => {
      // Call loading complete first to start LandingPage rendering
      onLoadingComplete()
      // Then start fading out after a brief delay to ensure overlap
      setTimeout(() => {
        setIsExiting(true)
        onLoadingExit()
      }, 50)
    }, 6000) // 3s zoom + 3s dot-to-divider animation
  }, [onLoadingComplete, onLoadingExit, enterButtonClicked])
  
  return (
    <div className={`fixed inset-0 w-full h-full overflow-hidden bg-black z-[9999] transition-opacity duration-300 ${
      isExiting ? 'opacity-0' : 'opacity-100'
    }`}>
      {/* Custom Cursor for loading experience */}
      <CustomCursor />
      
      {/* Spiral Animation Background */}
      <div className="absolute inset-0 pointer-events-none">
        <SpiralAnimation 
          triggerZoom={triggerZoom} 
          onInteractive={handleInteractive}
        />
      </div>

      {/* Magnetic Lines Animation - appears during divider shrinking phase */}
      {showMagnetLines && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <mask id="ovalMaskLoading">
                <rect width="100%" height="100%" fill="black" />
                <ellipse 
                  cx="50%" 
                  cy="50%" 
                  rx="35%" 
                  ry="18%" 
                  fill="white"
                />
              </mask>
            </defs>
          </svg>
          <div style={{ mask: 'url(#ovalMaskLoading)', WebkitMask: 'url(#ovalMaskLoading)' }}>
            <DynamicMagnetLines
              rows={15}
              columns={20}
              lineColor="#efefef"
              lineWidth="2px"
              lineHeight="20px"
              baseAngle={-15}
              className="opacity-20"
              animateIn={true}
              animationCenter={magnetLinesCenter}
            />
          </div>
        </div>
      )}
      
      {/* Layout matching LandingPage exactly */}
      <div className="w-full flex relative h-full">
        {/* Left Side - ANKUR */}
        <div className="flex-1 flex items-center justify-end pr-8 relative z-10">
          <div className="text-right pointer-events-none">
            <div className="relative h-[1.5em] mb-8">
              <p className={`text-sm sm:text-base md:text-lg text-white/70 tracking-wider transition-all duration-1000 absolute top-0 right-0 ${
                'opacity-0'
              }`}>EXPLORE MY</p>
            </div>
            <div className="flex flex-col items-end">
              <div className="relative h-[1.1em] mb-8">
                <div className="relative w-[8rem] h-[1.1em]">
                  <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider font-sans absolute top-0 right-0 transition-all duration-1000 ${
                    textAnimationPhase >= 2 ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                  }`}>
                    ANKUR
                  </h1>
                </div>
              </div>
              <div className="relative h-[1.5em] mt-8">
                <p className={`text-xs sm:text-sm text-white/50 tracking-widest transition-all duration-1000 absolute top-0 right-0 whitespace-nowrap ${
                  textAnimationPhase >= 4 ? 'opacity-100' : 'opacity-0'
                }`}>WEBSITE</p>
              </div>
            </div>
          </div>
        </div>

        {/* WELCOME TO text centered - matching DISCOVER size and style */}
        <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 text-center transition-all duration-1000 z-15 ${
          triggerZoom ? 'opacity-0' : textAnimationPhase >= 1 ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ marginTop: '-80px' }}
        >
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/70 tracking-wider whitespace-nowrap">WELCOME TO</p>
        </div>

        {/* Enter button positioned below ANKUR PRASAD */}
        <div 
          ref={enterButtonRef}
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 text-center transition-all duration-1500 z-[100] ${
            enterVisible && !enterButtonClicked ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{ marginTop: '120px' }}
        >
          <ThanosSnapEffect onClick={handleEnter}>
            <button 
              className="
                text-white text-lg sm:text-xl tracking-[0.2em] uppercase font-extralight
                px-6 py-2 sm:px-8 sm:py-3 border border-white/30 rounded-full
                backdrop-blur-sm bg-white/10
                transition-all duration-500 hover:scale-105
                hover:tracking-[0.3em] hover:bg-white/20 hover:border-white/60
                animate-pulse hover:animate-none mb-8
                cursor-pointer pointer-events-auto
              "
              style={{ zIndex: 101 }}
            >
              Enter
            </button>
          </ThanosSnapEffect>
        </div>

        {/* Right Side - PRASAD */}
        <div className="flex-1 flex items-center justify-start pl-8 relative">
          <div className="text-left relative z-10 pointer-events-none">
            <p className={`text-sm sm:text-base md:text-lg text-white/70 mb-8 tracking-wider transition-all duration-1000 ${
              'opacity-0'
            }`}>EXPLORE MY</p>
            <div className="flex flex-col items-start">
              <div className="relative h-[1.1em] mb-8">
                <div className="relative w-[20rem] h-[1.1em]">
                  <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-wider font-sans absolute top-0 left-0 transition-all duration-1000 ${
                    textAnimationPhase >= 3 ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'
                  }`}>
                    PRASAD
                  </h1>
                </div>
              </div>
              <div className="relative h-[1.5em] mt-8">
                <p className={`text-xs sm:text-sm text-white/50 tracking-widest transition-all duration-1000 absolute top-0 left-0 ${
                  textAnimationPhase >= 5 ? 'opacity-100' : 'opacity-0'
                }`}>PORTFOLIO</p>
              </div>
            </div>
          </div>
          {/* Gradient background matching landing page */}
          <div className="absolute right-0 top-0 h-full w-1/2 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-radial from-blue-900/30 to-transparent opacity-50 z-0"></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoadingExperience