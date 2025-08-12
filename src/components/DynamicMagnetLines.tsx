import React, { useRef, useEffect, useState } from "react";

interface DynamicMagnetLinesProps {
  rows?: number;
  columns?: number;
  containerSize?: string;
  lineColor?: string;
  lineWidth?: string;
  lineHeight?: string;
  baseAngle?: number;
  className?: string;
  style?: React.CSSProperties;
  animateIn?: boolean;
  animationCenter?: { x: number; y: number };
}

function DynamicMagnetLines({
  rows = 15,
  columns = 20,
  containerSize = "80vmin",
  lineColor = "#efefef",
  lineWidth = "1px",
  lineHeight = "20px",
  baseAngle = -10,
  className = "",
  style = {},
  animateIn = false,
  animationCenter = { x: 50, y: 50 } // Percentage values
}: DynamicMagnetLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [animationProgress, setAnimationProgress] = useState(animateIn ? 0 : 1);

  // Animate in the magnetic lines with radial effect
  useEffect(() => {
    if (animateIn) {
      const startTime = Date.now();
      const duration = 1500; // 1.5 seconds
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Eased progress for smooth animation
        const easedProgress = 1 - Math.pow(1 - progress, 3); // Ease out cubic
        setAnimationProgress(easedProgress);
        
        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };
      
      requestAnimationFrame(animate);
    }
  }, [animateIn]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll("span");

    const onPointerMove = (pointer: { x: number; y: number }) => {
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const centerX = rect.x + rect.width / 2;
        const centerY = rect.y + rect.height / 2;

        const b = pointer.x - centerX;
        const a = pointer.y - centerY;
        const c = Math.sqrt(a * a + b * b) || 1;
        const r =
          ((Math.acos(b / c) * 180) / Math.PI) * (pointer.y > centerY ? 1 : -1);

        (item as HTMLElement).style.setProperty("--rotate", `${r}deg`);
      });
    };

    const handleMouseMove = (event: MouseEvent) => {
      onPointerMove({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", handleMouseMove);

    if (items.length) {
      const middleIndex = Math.floor(items.length / 2);
      const rect = items[middleIndex].getBoundingClientRect();
      onPointerMove({ x: rect.x, y: rect.y });
    }

    return () => {
      window.removeEventListener("pointermove", handleMouseMove);
    };
  }, []);

  const total = rows * columns;
  
  const spans = Array.from({ length: total }, (_, i) => {
    const row = Math.floor(i / columns);
    const col = i % columns;
    
    // Calculate position as percentages
    const x = (col / (columns - 1)) * 100;
    const y = (row / (rows - 1)) * 100;
    
    // Calculate distance from animation center for sequential fade-in
    const dx = x - animationCenter.x;
    const dy = y - animationCenter.y;
    const distanceFromCenter = Math.sqrt(dx * dx + dy * dy);
    
    // Calculate the maximum distance (diagonal)
    const maxDistance = Math.sqrt(100 * 100 + 100 * 100);
    
    // Calculate animation radius
    const animationRadius = animationProgress * maxDistance * 1.2;
    
    // Determine opacity based on animation progress
    let opacity = 1;
    if (animateIn) {
      if (distanceFromCenter > animationRadius) {
        opacity = 0;
      } else {
        // Fade in effect at the edge
        const fadeZone = 20; // Percentage units
        const fadeProgress = Math.max(0, Math.min(1, (animationRadius - distanceFromCenter) / fadeZone));
        opacity = fadeProgress;
      }
    }

    return (
      <span
        key={i}
        className="block origin-center transition-opacity duration-200"
        style={{
          backgroundColor: lineColor,
          width: lineWidth,
          height: lineHeight,
          "--rotate": `${baseAngle}deg`,
          transform: "rotate(var(--rotate))",
          willChange: "transform",
          opacity: opacity
        } as React.CSSProperties}
      />
    );
  });

  return (
    <div
      ref={containerRef}
      className={`grid place-items-center ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        width: '100vw',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        ...style
      }}
    >
      {spans}
    </div>
  );
}

export { DynamicMagnetLines };
