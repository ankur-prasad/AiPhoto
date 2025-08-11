import { useRef, useEffect, useCallback } from "react";

interface DynamicMagnetLinesProps {
  rows?: number;
  columns?: number;
  containerSize?: string;
  lineWidth?: string;
  lineHeight?: string;
  baseAngle?: number;
  className?: string;
  style?: React.CSSProperties;
  // Gradient colors from the background
  gradientColors?: string[];
  gradientStops?: number[];
  gradientSize?: { width: number; height: number; centerX: number; centerY: number };
}

function DynamicMagnetLines({
  rows = 12,
  columns = 20,
  containerSize = "80vmin",
  lineWidth = "3px",
  lineHeight = "30px",
  baseAngle = -15,
  className = "",
  style = {},
  gradientColors = [
    "#f5f5f4", // stone-100 (light beige center)
    "#5eead4", // teal-200 (light teal)
    "#14b8a6", // teal-500 (bright teal)
    "#0f766e", // teal-700 (darker teal)
    "#475569", // slate-600 (lighter dark)
    "#374151", // slate-700 (medium dark)
    "#1e293b", // slate-800 (dark slate)
    "#0f172a"  // slate-900 (darkest edges)
  ],
  gradientStops = [5, 15, 30, 45, 60, 75, 90, 100],
  gradientSize = { width: 100, height: 120, centerX: 50, centerY: 50 }
}: DynamicMagnetLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Function to get color based on position in gradient
  const getColorForPosition = useCallback((x: number, y: number, screenWidth: number, screenHeight: number) => {
    // Calculate distance from gradient center
    const centerX = screenWidth * (gradientSize.centerX / 100);
    const centerY = screenHeight * (gradientSize.centerY / 100);
    
    const dx = x - centerX;
    const dy = y - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    // Calculate the gradient radius at this position
    const gradientRadiusX = (screenWidth * gradientSize.width) / 200; // /200 because it's percentage/2
    const gradientRadiusY = (screenHeight * gradientSize.height) / 200;
    const ellipticalDistance = Math.sqrt(
      (dx * dx) / (gradientRadiusX * gradientRadiusX) + 
      (dy * dy) / (gradientRadiusY * gradientRadiusY)
    );
    
    // Convert distance to percentage (0-100)
    const distancePercent = Math.min(ellipticalDistance * 100, 100);
    
    // Find the appropriate color based on gradient stops
    for (let i = 0; i < gradientStops.length - 1; i++) {
      if (distancePercent <= gradientStops[i + 1]) {
        // Interpolate between colors
        const t = (distancePercent - gradientStops[i]) / (gradientStops[i + 1] - gradientStops[i]);
        return interpolateColors(gradientColors[i], gradientColors[i + 1], t);
      }
    }
    
    return gradientColors[gradientColors.length - 1];
  }, [gradientColors, gradientStops, gradientSize]);

  // Function to interpolate between two hex colors
  const interpolateColors = (color1: string, color2: string, t: number): string => {
    const hex1 = color1.replace('#', '');
    const hex2 = color2.replace('#', '');
    
    const r1 = parseInt(hex1.substr(0, 2), 16);
    const g1 = parseInt(hex1.substr(2, 2), 16);
    const b1 = parseInt(hex1.substr(4, 2), 16);
    
    const r2 = parseInt(hex2.substr(0, 2), 16);
    const g2 = parseInt(hex2.substr(2, 2), 16);
    const b2 = parseInt(hex2.substr(4, 2), 16);
    
    const r = Math.round(r1 + (r2 - r1) * t);
    const g = Math.round(g1 + (g2 - g1) * t);
    const b = Math.round(b1 + (b2 - b1) * t);
    
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  };

  // Function to get contrasting color for better visibility
  const getContrastingColor = useCallback((backgroundColor: string): string => {
    const hex = backgroundColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    
    // Calculate luminance
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    
    // Return dark color for light backgrounds, light color for dark backgrounds
    if (luminance > 0.5) {
      // Light background - return darker version of the background color
      return `rgb(${Math.round(r * 0.3)}, ${Math.round(g * 0.3)}, ${Math.round(b * 0.3)})`;
    } else {
      // Dark background - return lighter version of the background color
      return `rgb(${Math.min(255, Math.round(r * 2))}, ${Math.min(255, Math.round(g * 2))}, ${Math.min(255, Math.round(b * 2))})`;
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const items = container.querySelectorAll("span");
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    // Update colors based on position
    const updateColors = () => {
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        const centerX = rect.x + rect.width / 2;
        const centerY = rect.y + rect.height / 2;
        
        const backgroundColor = getColorForPosition(centerX, centerY, screenWidth, screenHeight);
        const lineColor = getContrastingColor(backgroundColor);
        
        (item as HTMLElement).style.backgroundColor = lineColor;
      });
    };

    // Initial color update
    updateColors();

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

    const handleResize = () => {
      updateColors();
    };

    // Use both mousemove and pointermove for better compatibility
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("pointermove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    if (items.length) {
      const middleIndex = Math.floor(items.length / 2);
      const rect = items[middleIndex].getBoundingClientRect();
      onPointerMove({ x: rect.x, y: rect.y });
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("pointermove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [rows, columns, getColorForPosition, getContrastingColor]);

  const total = rows * columns;
  const spans = Array.from({ length: total }, (_, i) => (
    <span
      key={i}
      className="block origin-center transition-colors duration-300"
      style={{
        width: lineWidth,
        height: lineHeight,
        "--rotate": `${baseAngle}deg`,
        transform: "rotate(var(--rotate))",
        willChange: "transform, background-color"
      } as React.CSSProperties}
    />
  ));

  return (
    <div
      ref={containerRef}
      className={`grid w-full h-full ${className}`}
      style={{
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
        width: '100vw',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 0,
        ...style
      }}
    >
      {spans}
    </div>
  );
}

export { DynamicMagnetLines };
