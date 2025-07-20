"use client";

import React, { useRef, useState, useEffect, Suspense } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { locations } from '@/data/locations';

interface GlobeProps {
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
  autoRotate?: boolean;
  showMarkers?: boolean;
}

const Globe: React.FC<GlobeProps> = ({ 
  scale = 1, 
  position = [0, 0, 0], 
  rotation = [0, 0, 0],
  autoRotate = true,
  showMarkers = true
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Use state to track loading status and store textures
  const [textures, setTextures] = useState<{
    earthMap?: THREE.Texture;
    earthBump?: THREE.Texture;
    earthSpec?: THREE.Texture;
    earthNormal?: THREE.Texture;
    earthClouds?: THREE.Texture;
  }>({});
  
  // Simplified approach - use a simpler Earth with no textures
  // to avoid loading issues while development is in progress
  
  // Simple rotation animation
  useFrame(() => {
    if (meshRef.current && autoRotate) {
      meshRef.current.rotation.y += 0.001;
    }
  });
  
  // Simple rotation animation
  useFrame(() => {
    if (meshRef.current && autoRotate) {
      meshRef.current.rotation.y += 0.001;
    }
  });

  return (
    <group scale={scale} position={position} rotation={rotation}>
      {/* Earth sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[2, 64, 64]} />
        <meshStandardMaterial 
          color="#1a4d8e" 
          roughness={0.7}
          metalness={0.3}
          emissive="#0a2a5e"
          emissiveIntensity={0.2}
        />
      </mesh>
      
      {/* Cloud layer */}
      <mesh>
        <sphereGeometry args={[2.005, 64, 64]} />
        <meshBasicMaterial 
          color="white" 
          transparent={true}
          opacity={0.1}
        />
      </mesh>
      
      {/* Atmosphere glow effect */}
      <mesh>
        <sphereGeometry args={[2.05, 64, 64]} />
        <meshBasicMaterial 
          color="#4fc3f7" 
          transparent={true} 
          opacity={0.05} 
        />
      </mesh>
      
      {/* Outer atmosphere */}
      <mesh>
        <sphereGeometry args={[2.1, 64, 64]} />
        <meshBasicMaterial 
          color="#64b5f6" 
          transparent={true} 
          opacity={0.03} 
        />
      </mesh>
      
      {/* Location markers */}
      {showMarkers && locations.map((location, index) => {
        // Convert lat/long to 3D coordinates
        const lat = location.coordinates[0] * (Math.PI / 180);
        const lng = -location.coordinates[1] * (Math.PI / 180);
        const r = 2.01;
        
        // Convert to Cartesian coordinates
        const x = r * Math.cos(lat) * Math.cos(lng);
        const y = r * Math.sin(lat);
        const z = r * Math.cos(lat) * Math.sin(lng);
        
        return (
          <group key={index} position={[x, y, z]}>
            {/* Marker dot */}
            <mesh>
              <sphereGeometry args={[0.02, 16, 16]} />
              <meshBasicMaterial color="#00ffff" />
            </mesh>
            
            {/* Glow around marker */}
            <mesh>
              <sphereGeometry args={[0.03, 16, 16]} />
              <meshBasicMaterial 
                color="#00ffff" 
                transparent={true} 
                opacity={0.3} 
              />
            </mesh>
            
            {/* Pulse animation */}
            <mesh>
              <sphereGeometry args={[0.04, 16, 16]} />
              <meshBasicMaterial 
                color="#00ffff" 
                transparent={true} 
                opacity={0.1} 
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export default Globe;