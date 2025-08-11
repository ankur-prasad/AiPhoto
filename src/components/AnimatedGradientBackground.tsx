import { motion } from "framer-motion";
import React, { useEffect, useRef } from "react";

interface AnimatedGradientBackgroundProps {
   /** 
    * Initial size of the radial gradient, defining the starting width. 
    * @default 110
    */
   startingGap?: number;

   /**
    * Enables or disables the breathing animation effect.
    * @default false
    */
   Breathing?: boolean;

   /**
    * Array of colors to use in the radial gradient.
    * Each color corresponds to a stop percentage in `gradientStops`.
    * @default ["#f5f5f4", "#14b8a6", "#0f766e", "#1e293b", "#0f172a"]
    */
   gradientColors?: string[];

   /**
    * Array of percentage stops corresponding to each color in `gradientColors`.
    * The values should range between 0 and 100.
    * @default [20, 40, 60, 80, 100]
    */
   gradientStops?: number[];

   /**
    * Speed of the breathing animation. 
    * Lower values result in slower animation.
    * @default 0.02
    */
   animationSpeed?: number;

   /**
    * Maximum range for the breathing animation in percentage points.
    * Determines how much the gradient "breathes" by expanding and contracting.
    * @default 5
    */
   breathingRange?: number;

   /**
    * Additional inline styles for the gradient container.
    * @default {}
    */
   containerStyle?: React.CSSProperties;

   /**
    * Additional class names for the gradient container.
    * @default ""
    */
   containerClassName?: string;

   /**
    * Additional top offset for the gradient container form the top to have a more flexible control over the gradient.
    * @default 0
    */
   topOffset?: number;
}

/**
 * AnimatedGradientBackground
 *
 * This component renders a customizable animated radial gradient background with a subtle breathing effect.
 * It uses `framer-motion` for an entrance animation and raw CSS gradients for the dynamic background.
 *
 *
 * @param {AnimatedGradientBackgroundProps} props - Props for configuring the gradient animation.
 * @returns JSX.Element
 */
const AnimatedGradientBackground: React.FC<AnimatedGradientBackgroundProps> = ({
   startingGap = 125,
   Breathing = true,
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
   /**
    * Array of percentage stops corresponding to each color in `gradientColors`.
    * The values should range between 0 and 100.
    * @default [5, 18, 25, 32, 60, 75, 90, 100]
    */
   gradientStops = [5, 18, 25, 32, 60, 75, 90, 100],
   animationSpeed = 0.01,
   breathingRange = 8,
   containerStyle = {},
   topOffset = 0,
   containerClassName = "",
}) => {

   // Validation: Ensure gradientStops and gradientColors lengths match
   if (gradientColors.length !== gradientStops.length) {
      throw new Error(
         `GradientColors and GradientStops must have the same length.
     Received gradientColors length: ${gradientColors.length},
     gradientStops length: ${gradientStops.length}`
      );
   }

   const containerRef = useRef<HTMLDivElement | null>(null);
   const rightSideRef = useRef<HTMLDivElement | null>(null);

   useEffect(() => {
      let animationFrame: number;
      let width = startingGap;
      let directionWidth = 1;

      const animateGradient = () => {
         if (width >= startingGap + breathingRange) directionWidth = -1;
         if (width <= startingGap - breathingRange) directionWidth = 1;

         if (!Breathing) directionWidth = 0;
         width += directionWidth * animationSpeed;

         const gradientStopsString = gradientStops
            .map((stop, index) => `${gradientColors[index]} ${stop}%`)
            .join(", ");

         // Left side gradient - positioned from the center
         const leftGradient = `radial-gradient(${width * 2}% ${width * 2.4}% at 100% 50%, ${gradientStopsString})`;
         
         // Right side gradient - positioned from the center
         const rightGradient = `radial-gradient(${width * 2}% ${width * 2.4}% at 0% 50%, ${gradientStopsString})`;

         if (containerRef.current) {
            containerRef.current.style.background = leftGradient;
         }
         
         if (rightSideRef.current) {
            rightSideRef.current.style.background = rightGradient;
         }

         animationFrame = requestAnimationFrame(animateGradient);
      };

      animationFrame = requestAnimationFrame(animateGradient);

      return () => cancelAnimationFrame(animationFrame); // Cleanup animation
   }, [startingGap, Breathing, gradientColors, gradientStops, animationSpeed, breathingRange, topOffset]);

   return (
      <motion.div
         key="animated-gradient-background"
         initial={{
            opacity: 0,
            scale: 1.5,
         }}
         animate={{
            opacity: 1,
            scale: 1,
            transition: {
               duration: 2,
               ease: [0.25, 0.1, 0.25, 1], // Cubic bezier easing
             },
         }}
         className={`absolute inset-0 overflow-hidden ${containerClassName}`}
      >
         {/* Left side gradient */}
         <div
            ref={containerRef}
            style={containerStyle}
            className="absolute left-0 top-0 bottom-0 w-1/2 transition-transform"
         />
         {/* Right side gradient */}
         <div
            ref={rightSideRef}
            style={containerStyle}
            className="absolute right-0 top-0 bottom-0 w-1/2 transition-transform"
         />
      </motion.div>
   );
};

export default AnimatedGradientBackground;
