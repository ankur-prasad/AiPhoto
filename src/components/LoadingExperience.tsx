'use client'

import { SpiralAnimation } from "@/components/ui/spiral-animation"
import { ThanosSnapEffect } from "@/components/ui/thanos-snap-effect"
import CustomCursor from './CustomCursor'
import { useState, useEffect, useCallback, useRef } from 'react'

interface LoadingExperienceProps {
  onLoadingComplete: () => void
}

const LoadingExperience: React.FC<LoadingExperienceProps> = ({ 
  onLoadingComplete
}) => {
  const [enterVisible, setEnterVisible] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const [triggerZoom, setTriggerZoom] = useState(false)
  const [enterButtonClicked, setEnterButtonClicked] = useState(false)
  const [textAnimationPhase, setTextAnimationPhase] = useState(0)
  const [showTutorial, setShowTutorial] = useState(false)
  const [tutorialFading, setTutorialFading] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [windowWidth, setWindowWidth] = useState(0)
  const tutorialTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const lastMouseMoveRef = useRef<number>(Date.now())

  // Track window width for tooltip positioning
  useEffect(() => {
    const updateWindowWidth = () => setWindowWidth(window.innerWidth)
    updateWindowWidth()
    window.addEventListener('resize', updateWindowWidth)
    return () => window.removeEventListener('resize', updateWindowWidth)
  }, [])
  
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
  
  // Start tutorial timer
  const startTutorialTimer = useCallback(() => {
    if (tutorialTimeoutRef.current) {
      clearTimeout(tutorialTimeoutRef.current)
    }
    
    tutorialTimeoutRef.current = setTimeout(() => {
      setShowTutorial(true)
      setTutorialFading(false)
    }, 2000) // Show tutorial after 2 seconds of no mouse movement
  }, [])

  // Hide tutorial with animation
  const hideTutorial = useCallback(() => {
    if (showTutorial && !tutorialFading) {
      setTutorialFading(true)
      setTimeout(() => {
        setShowTutorial(false)
        setTutorialFading(false)
      }, 300) // Wait for fade-out animation
    }
  }, [showTutorial, tutorialFading])

  // Handle when animation becomes interactive (dots pause and become mouse-responsive)
  const handleInteractive = useCallback(() => {
    setIsInteractive(true)
    // Start tutorial timer when interactivity begins
    startTutorialTimer()
    // Small delay before showing enter button for smoothness
    setTimeout(() => {
      setEnterVisible(true)
    }, 300)
  }, [startTutorialTimer])

  // Handle mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      lastMouseMoveRef.current = Date.now()
      
      // If tutorial is showing and user moves mouse, hide it
      if (showTutorial) {
        hideTutorial()
      }
      
      // If interactive mode is on and tutorial is not showing, restart tutorial timer
      if (isInteractive && !showTutorial && !tutorialFading) {
        startTutorialTimer()
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (tutorialTimeoutRef.current) {
        clearTimeout(tutorialTimeoutRef.current)
      }
    }
  }, [isInteractive, showTutorial, tutorialFading, startTutorialTimer, hideTutorial])
  
  // Handle loading completion
  const handleEnter = useCallback(() => {
    if (enterButtonClicked) return // Prevent multiple clicks
    
    setEnterButtonClicked(true)
    setTriggerZoom(true)
    // Wait for zoom animation + dot-to-divider animation to complete
    // Sped up zoom, slower dot-to-divider
    setTimeout(() => {
      setIsExiting(true)
      setTimeout(() => {
        onLoadingComplete()
      }, 500)
    }, 5000) // 3s zoom + 2s dot-to-divider animation
  }, [onLoadingComplete, enterButtonClicked])
  
  // No auto-proceed - wait for user click
  
  return (
    <div className={`fixed inset-0 w-full h-full overflow-hidden bg-black z-[9999] transition-opacity duration-800 ${
      isExiting ? 'opacity-0' : 'opacity-100'
    }`}>
      {/* Custom Cursor for loading experience */}
      <CustomCursor />
      
      {/* Tutorial tooltip */}
      {showTutorial && isInteractive && (
        <div 
          className="fixed z-[10000] pointer-events-none"
          style={{
            left: mousePosition.x + 20,
            top: mousePosition.y - 50,
            transform: mousePosition.x > windowWidth / 2 ? 'translateX(-100%) translateX(-40px)' : 'none'
          }}
        >
          <div className={`bg-black/90 backdrop-blur-sm text-white px-4 py-2 rounded-lg shadow-lg max-w-xs border border-white/20 ${
            tutorialFading ? 'animate-tutorial-fade-out' : 'animate-tutorial-slide-in'
          }`}>
            <div className="text-sm font-medium">Move around to interact with the dots</div>
            <div className="text-xs text-white/70 mt-1">Watch them respond to your cursor</div>
            {/* Arrow pointing to cursor */}
            <div 
              className="absolute w-0 h-0 border-l-[8px] border-r-[8px] border-t-[8px] border-l-transparent border-r-transparent border-t-black/90"
              style={{
                bottom: '-8px',
                left: mousePosition.x > windowWidth / 2 ? 'calc(100% - 20px)' : '20px'
              }}
            />
          </div>
        </div>
      )}
      
      {/* Spiral Animation Background */}
      <div className="absolute inset-0 pointer-events-none">
        <SpiralAnimation 
          triggerZoom={triggerZoom} 
          onInteractive={handleInteractive}
        />
      </div>
      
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
        <div className={`absolute left-1/2 top-1/2 -translate-x-1/2 text-center transition-all duration-1500 z-[100] ${
          enterVisible && !enterButtonClicked ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
        style={{ marginTop: '120px' }}>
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