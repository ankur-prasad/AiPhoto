"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface VerticalLightBeamProps {
  children?: React.ReactNode;
  className?: string;
  isHovered?: boolean;
}

export const VerticalLightBeam: React.FC<VerticalLightBeamProps> = ({
  children,
  className,
  isHovered = false,
}) => {
  return (
    <div
      className={cn(
        "relative flex min-h-screen flex-col items-center justify-center overflow-hidden w-full z-0",
        className
      )}
    >
      <div className="relative flex w-full flex-1 scale-x-125 items-center justify-center isolate z-0">
        {/* Left side conic gradient */}
        <motion.div
          initial={{ opacity: 0.5, height: "15rem" }}
          animate={{ 
            opacity: 1, 
            height: isHovered ? "100vh" : "70vh",
            top: isHovered ? "0%" : "15%"
          }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto right-1/2 w-56 overflow-visible h-[70vh] bg-gradient-conic from-blue-500 via-transparent to-transparent [--conic-position:from_160deg_at_center_left]"
        >
          <div className="absolute h-[100%] top-0 bg-slate-950 w-40 right-0 z-20 [mask-image:linear-gradient(to_left,white,transparent)]" />
          <div className="absolute h-40 top-0 bg-slate-950 w-[100%] right-0 z-20 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
          <div className="absolute h-40 bottom-0 bg-slate-950 w-[100%] right-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>

        {/* Right side conic gradient */}
        <motion.div
          initial={{ opacity: 0.5, height: "15rem" }}
          animate={{ 
            opacity: 1, 
            height: isHovered ? "100vh" : "70vh",
            top: isHovered ? "0%" : "15%"
          }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
          style={{
            backgroundImage: `conic-gradient(var(--conic-position), var(--tw-gradient-stops))`,
          }}
          className="absolute inset-auto left-1/2 w-56 h-[70vh] bg-gradient-conic from-transparent via-transparent to-orange-500 [--conic-position:from_20deg_at_center_right]"
        >
          <div className="absolute h-[100%] top-0 bg-slate-950 w-40 left-0 z-20 [mask-image:linear-gradient(to_right,white,transparent)]" />
          <div className="absolute h-40 top-0 bg-slate-950 w-[100%] left-0 z-20 [mask-image:linear-gradient(to_bottom,white,transparent)]" />
          <div className="absolute h-40 bottom-0 bg-slate-950 w-[100%] left-0 z-20 [mask-image:linear-gradient(to_top,white,transparent)]" />
        </motion.div>

        {/* Center blur effects */}
        <div className="absolute left-1/2 w-48 h-full -translate-x-1/2 scale-y-150 bg-slate-950 blur-2xl"></div>
        <div className="absolute left-1/2 z-50 w-48 h-full bg-transparent opacity-10 backdrop-blur-md -translate-x-1/2"></div>
        
        {/* Center bright beam */}
        <div className="absolute inset-auto z-50 w-36 h-[28rem] left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-400 via-orange-300 to-orange-500 opacity-50 blur-3xl"></div>
        
        {/* Center line beam that grows/shrinks */}
        <motion.div
          initial={{ height: "8rem" }}
          animate={{ 
            height: isHovered ? "100vh" : "70vh",
            top: isHovered ? "0%" : "15%"
          }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-30 w-36 h-[70vh] left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-400 via-orange-300 to-orange-500 blur-2xl"
        ></motion.div>
        
        {/* The actual divider line */}
        <motion.div
          initial={{ height: "15rem" }}
          animate={{ 
            height: isHovered ? "100vh" : "70vh",
            top: isHovered ? "0%" : "15%"
          }}
          transition={{
            duration: 0.5,
            ease: "easeInOut",
          }}
          className="absolute inset-auto z-50 w-0.5 h-[70vh] left-1/2 -translate-x-1/2 bg-gradient-to-b from-blue-400 via-orange-300 to-orange-500"
        ></motion.div>

        {/* Top and bottom masks */}
        <div className="absolute inset-auto z-40 w-full h-44 top-0 bg-slate-950"></div>
        <div className="absolute inset-auto z-40 w-full h-44 bottom-0 bg-slate-950"></div>
      </div>

      {children && (
        <div className="relative z-50 flex flex-col items-center px-5">
          {children}
        </div>
      )}
    </div>
  );
};
