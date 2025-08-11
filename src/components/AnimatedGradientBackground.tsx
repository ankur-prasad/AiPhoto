import { motion } from "framer-motion";
import React from "react";

interface AnimatedGradientBackgroundProps {
   /**
    * Additional class names for the gradient container.
    * @default ""
    */
   containerClassName?: string;
}

/**
 * AnimatedGradientBackground
 *
 * This component renders simple light beam effects on each side of the screen.
 * Much simpler than the previous complex animated gradient.
 *
 * @param {AnimatedGradientBackgroundProps} props - Props for configuring the light beams.
 * @returns JSX.Element
 */
const AnimatedGradientBackground: React.FC<AnimatedGradientBackgroundProps> = ({
   containerClassName = "",
}) => {

   return (
      <motion.div
         key="animated-gradient-background"
         initial={{
            opacity: 0,
         }}
         animate={{
            opacity: 1,
            transition: {
               duration: 2,
               ease: [0.25, 0.1, 0.25, 1],
            },
         }}
         className={`absolute inset-0 overflow-hidden ${containerClassName}`}
      >
         {/* Simple background */}
         <div className="absolute inset-0 bg-slate-950" />
         
         {/* Subtle side light beams */}
         <div className="absolute left-0 top-0 bottom-0 w-1/6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-blue-400/2 to-transparent opacity-30" />
         </div>
         
         <div className="absolute right-0 top-0 bottom-0 w-1/6">
            <div className="absolute inset-0 bg-gradient-to-l from-orange-500/5 via-orange-400/2 to-transparent opacity-30" />
         </div>
      </motion.div>
   );
};

export default AnimatedGradientBackground;
