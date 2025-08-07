"use client";

import createGlobe, { COBEOptions } from "cobe";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { locations } from '@/data/locations';

// Convert our locations to COBE marker format
const createMarkers = () => {
  return locations.map(location => ({
    location: [location.coordinates[0], location.coordinates[1]] as [number, number],
    size: 0.08
  }));
};

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 0,
  diffuse: 0.4,
  mapSamples: 16000, // Back to original for better performance
  mapBrightness: 1.2,
  baseColor: [1, 1, 1],
  markerColor: [251 / 255, 100 / 255, 21 / 255],
  glowColor: [1, 1, 1],
  markers: createMarkers(),
};

export function CobeGlobe({
  className,
  config = GLOBE_CONFIG,
  autoRotate = true,
  showMarkers = true,
  onMarkerClick,
}: {
  className?: string;
  config?: COBEOptions;
  autoRotate?: boolean;
  showMarkers?: boolean;
  onMarkerClick?: (locationIndex: number) => void;
}) {
  const phiRef = useRef(0);
  const widthRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const [r, setR] = useState(0);
  const isDraggingRef = useRef(false);

  const updatePointerInteraction = (value: number | null) => {
    pointerInteracting.current = value;
    isDraggingRef.current = value !== null;
    
    if (canvasRef.current) {
      canvasRef.current.style.cursor = value ? "grabbing" : "grab";
    }
  };

  const updateMovement = (clientX: number) => {
    if (pointerInteracting.current !== null) {
      const delta = clientX - pointerInteracting.current;
      pointerInteractionMovement.current = delta;
      
      // Only update if we're actually dragging (movement threshold)
      if (Math.abs(delta) > 2) {
        isDraggingRef.current = true;
        // Reduce sensitivity significantly for smoother control
        setR(delta / 300);
      }
    }
  };

  const onRender = useCallback(
    (state: Record<string, any>) => {
      // Only auto-rotate if not interacting and auto-rotate is enabled
      if (!pointerInteracting.current && autoRotate) {
        phiRef.current += 0.005;
      }
      
      // Apply the rotation with current interaction
      state.phi = phiRef.current + r;
      state.width = widthRef.current * 2;
      state.height = widthRef.current * 2;
    },
    [r, autoRotate],
  );

  const onResize = useCallback(() => {
    if (canvasRef.current) {
      // Use the smaller dimension to maintain aspect ratio
      const rect = canvasRef.current.getBoundingClientRect();
      widthRef.current = Math.min(rect.width, rect.height);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("resize", onResize);
    onResize();

    const globeConfig = {
      ...config,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
      onRender,
      markers: showMarkers ? config.markers : [],
    };

    const globe = createGlobe(canvasRef.current!, globeConfig);

    setTimeout(() => {
      if (canvasRef.current) {
        canvasRef.current.style.opacity = "1";
      }
    });
    
    return () => {
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
  }, [config, onRender, showMarkers, onResize]);

  const handleCanvasClick = useCallback((e: React.MouseEvent) => {
    if (!onMarkerClick || !canvasRef.current) return;
    
    // Only handle clicks if we weren't dragging
    if (!isDraggingRef.current && Math.abs(pointerInteractionMovement.current) < 5) {
      const rect = canvasRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      
      // Simple click detection - in a real implementation you'd want to
      // calculate which marker was clicked based on screen coordinates
      // For now, we'll just detect if click is near center and trigger first marker
      const distance = Math.sqrt(x * x + y * y);
      if (distance < 0.3) {
        onMarkerClick(0); // Click first location for demo
      }
    }
    
    // Reset dragging state after click
    isDraggingRef.current = false;
  }, [onMarkerClick]);

  return (
    <div
      className={cn(
        "flex items-center justify-center w-full h-full",
        className,
      )}
    >
      <div className="relative w-full max-w-[600px] aspect-square">
        <canvas
          className={cn(
            "w-full h-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]",
            "will-change-transform", // Optimize for smooth animations
          )}
          ref={canvasRef}
          onClick={handleCanvasClick}
          onPointerDown={(e) => {
            isDraggingRef.current = false; // Reset dragging state
            updatePointerInteraction(
              e.clientX - pointerInteractionMovement.current,
            );
          }}
          onPointerUp={() => {
            updatePointerInteraction(null);
            // Small delay to prevent immediate click detection
            setTimeout(() => {
              isDraggingRef.current = false;
            }, 50);
          }}
          onPointerOut={() => {
            updatePointerInteraction(null);
            isDraggingRef.current = false;
          }}
          onMouseMove={(e) => updateMovement(e.clientX)}
          onTouchMove={(e) => {
            e.preventDefault(); // Prevent scrolling while dragging
            if (e.touches[0]) updateMovement(e.touches[0].clientX);
          }}
          style={{ touchAction: 'none' }} // Improve touch handling
        />
      </div>
    </div>
  );
}
