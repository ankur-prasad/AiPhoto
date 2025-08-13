"use client";

import React, { useEffect, useRef, useState } from 'react';
import { cn } from "@/lib/utils";
import { Location } from '@/data/types';

// Dynamic import of Cesium to handle SSR
const loadCesiumFromCDN = () => {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      resolve(null);
      return;
    }

    // Check if Cesium is already loaded
    if ((window as any).Cesium) {
      resolve((window as any).Cesium);
      return;
    }

    // Load Cesium CSS
    const cssLink = document.createElement('link');
    cssLink.rel = 'stylesheet';
    cssLink.href = 'https://cesium.com/downloads/cesiumjs/releases/1.110/Build/Cesium/Widgets/widgets.css';
    document.head.appendChild(cssLink);

    // Load Cesium JavaScript
    const script = document.createElement('script');
    script.src = 'https://cesium.com/downloads/cesiumjs/releases/1.110/Build/Cesium/Cesium.js';
    script.onload = () => {
      // Set the base URL for Cesium assets
      (window as any).CESIUM_BASE_URL = 'https://cesium.com/downloads/cesiumjs/releases/1.110/Build/Cesium/';
      resolve((window as any).Cesium);
    };
    script.onerror = () => {
      reject(new Error('Failed to load Cesium from CDN'));
    };
    document.head.appendChild(script);
  });
};

interface CesiumGlobeProps {
  className?: string;
  locations: Location[];
  onLocationClick?: (locationIndex: number) => void;
  autoRotate?: boolean;
  showMarkers?: boolean;
}

export function CesiumGlobe({
  className,
  locations = [],
  onLocationClick,
  autoRotate = true,
  showMarkers = true,
}: CesiumGlobeProps) {
  const cesiumContainerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [terrainStatus, setTerrainStatus] = useState<string>('Loading...');

  // Reset camera to default Earth view
  const resetView = () => {
    if (!viewerRef.current) return;
    
    const Cesium = (window as any).Cesium;
    if (!Cesium) return;

    viewerRef.current.camera.flyTo({
      destination: Cesium.Cartesian3.fromDegrees(0, 0, 15000000), // Global view
      orientation: {
        heading: 0,
        pitch: -Cesium.Math.PI_OVER_TWO, // Looking down at Earth
        roll: 0
      },
      duration: 2.0 // 2 second animation
    });
  };

  // Fly to mountainous areas to showcase terrain
  const flyToTerrain = (location: string) => {
    if (!viewerRef.current) return;
    
    const Cesium = (window as any).Cesium;
    if (!Cesium) return;

    const destinations = {
      himalayas: {
        destination: Cesium.Cartesian3.fromDegrees(86.9250, 27.9881, 50000), // Mt. Everest area
        orientation: {
          heading: Cesium.Math.toRadians(0),
          pitch: Cesium.Math.toRadians(-45), // 45-degree angle for better terrain view
          roll: 0
        }
      },
      alps: {
        destination: Cesium.Cartesian3.fromDegrees(7.6492, 46.0207, 30000), // Swiss Alps
        orientation: {
          heading: Cesium.Math.toRadians(45),
          pitch: Cesium.Math.toRadians(-30),
          roll: 0
        }
      },
      andes: {
        destination: Cesium.Cartesian3.fromDegrees(-70.0109, -24.6282, 40000), // Andes Mountains
        orientation: {
          heading: Cesium.Math.toRadians(90),
          pitch: Cesium.Math.toRadians(-35),
          roll: 0
        }
      },
      grandCanyon: {
        destination: Cesium.Cartesian3.fromDegrees(-112.1401, 36.0544, 15000), // Grand Canyon
        orientation: {
          heading: Cesium.Math.toRadians(30),
          pitch: Cesium.Math.toRadians(-25),
          roll: 0
        }
      }
    };

    const dest = destinations[location as keyof typeof destinations];
    if (dest) {
      viewerRef.current.camera.flyTo({
        ...dest,
        duration: 3.0
      });
    }
  };

  useEffect(() => {
    let mounted = true;
    
    const initializeCesium = async () => {
      if (!cesiumContainerRef.current) return;

      try {
        setTerrainStatus('Loading Cesium...');
        const Cesium = await loadCesiumFromCDN() as any;
        if (!Cesium || !mounted) return;

        setTerrainStatus('Creating viewer...');
        
        // Set Ion token
        Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJjZGYyOGRiMC00NzlmLTQ2Y2EtYmJiMS1iOWM2M2I1ZTQyNWMiLCJpZCI6MTE2NDQsImlhdCI6MTY1MDcxNzExNH0.KZchxLH7OBwZwPPGhDUZlOWP2xKQE2u0oKdSsOHNvBE';

        // Create the simplest possible viewer without 3D terrain
        const viewer = new Cesium.Viewer(cesiumContainerRef.current, {
          baseLayerPicker: false,
          geocoder: false,
          homeButton: false,
          sceneModePicker: false,
          navigationHelpButton: false,
          animation: false,
          timeline: false,
          fullscreenButton: false,
          vrButton: false,
          infoBox: false,
          selectionIndicator: false,
          // Force a reliable imagery provider
          imageryProvider: new Cesium.OpenStreetMapImageryProvider({
            url: 'https://a.tile.openstreetmap.org/',
            credit: 'OpenStreetMap'
          })
        });

        setTerrainStatus('Map imagery loaded ✓');

        // Try to add satellite imagery on top after a delay
        setTimeout(() => {
          try {
            console.log('Attempting to add satellite imagery overlay...');
            const esriSatellite = new Cesium.UrlTemplateImageryProvider({
              url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
              credit: 'Esri World Imagery',
              maximumLevel: 18
            });
            viewer.imageryLayers.addImageryProvider(esriSatellite);
            setTerrainStatus('Satellite imagery loaded ✓');
            console.log('Satellite imagery added successfully');
          } catch (satelliteError) {
            console.warn('Satellite imagery failed, keeping map view:', satelliteError);
            setTerrainStatus('Map view loaded ✓');
          }
        }, 3000);
        
        // Configure camera
        viewer.camera.setView({
          destination: Cesium.Cartesian3.fromDegrees(20, 30, 12000000),
          orientation: {
            heading: Cesium.Math.toRadians(15),
            pitch: Cesium.Math.toRadians(-60),
            roll: 0
          }
        });

        // Enable camera controls
        viewer.scene.screenSpaceCameraController.enableRotate = true;
        viewer.scene.screenSpaceCameraController.enableTranslate = true;
        viewer.scene.screenSpaceCameraController.enableZoom = true;
        viewer.scene.screenSpaceCameraController.enableTilt = true;
        // Add location markers if provided
        if (showMarkers && locations.length > 0) {
          locations.forEach((location, index) => {
            const position = Cesium.Cartesian3.fromDegrees(
              location.coordinates[1], // longitude
              location.coordinates[0], // latitude
              0
            );

            const entity = viewer.entities.add({
              position: position,
              point: {
                pixelSize: 15,
                color: Cesium.Color.ORANGE,
                outlineColor: Cesium.Color.WHITE,
                outlineWidth: 3,
                heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
              },
              label: {
                text: location.name,
                font: '16pt sans-serif',
                pixelOffset: new Cesium.Cartesian2(0, -40),
                fillColor: Cesium.Color.WHITE,
                outlineColor: Cesium.Color.BLACK,
                outlineWidth: 2,
                style: Cesium.LabelStyle.FILL_AND_OUTLINE,
                show: false,
              },
            });

            (entity as any).locationIndex = index;
          });

          // Handle click events
          viewer.cesiumWidget.screenSpaceEventHandler.setInputAction((event: any) => {
            const pickedEntity = viewer.scene.pick(event.position);
            if (pickedEntity && pickedEntity.id && typeof (pickedEntity.id as any).locationIndex === 'number') {
              const locationIndex = (pickedEntity.id as any).locationIndex;
              if (onLocationClick) {
                onLocationClick(locationIndex);
              }
              viewer.flyTo(pickedEntity.id);
            }
          }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

          // Show labels on hover
          viewer.cesiumWidget.screenSpaceEventHandler.setInputAction((event: any) => {
            const pickedEntity = viewer.scene.pick(event.endPosition);
            
            viewer.entities.values.forEach((entity: any) => {
              if (entity.label) {
                entity.label.show = false;
              }
            });

            if (pickedEntity && pickedEntity.id && pickedEntity.id.label) {
              pickedEntity.id.label.show = true;
            }
          }, Cesium.ScreenSpaceEventType.MOUSE_MOVE);
        }

        viewerRef.current = viewer;
        setIsLoaded(true);
        setTerrainStatus('Ready ✓');

      } catch (err) {
        console.error('Failed to initialize Cesium:', err);
        setError('Failed to load satellite globe. Please refresh the page.');
        setTerrainStatus('Failed to load');
      }
    };

    initializeCesium();

    return () => {
      mounted = false;
      if (viewerRef.current) {
        viewerRef.current.destroy();
        viewerRef.current = null;
      }
    };
  }, [locations, onLocationClick, showMarkers]);

  if (error) {
    return (
      <div className={cn("flex items-center justify-center h-full bg-slate-900", className)}>
        <div className="text-center text-white">
          <p className="text-lg mb-2">⚠️ {error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("relative w-full h-full", className)}>
      <div
        ref={cesiumContainerRef}
        className="w-full h-full"
        style={{ background: '#1a1a1a', cursor: 'grab' }}
      />
      
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-900">
          <div className="text-center text-white">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mb-4 mx-auto"></div>
            <p className="text-lg">Loading Satellite Globe...</p>
            <p className="text-sm text-gray-400 mt-2">{terrainStatus}</p>
          </div>
        </div>
      )}

      {isLoaded && (
        <div className="absolute bottom-4 left-4 bg-black/50 text-white text-sm p-3 rounded backdrop-blur-sm">
          <p className="font-semibold">🌍 Interactive Satellite Globe</p>
          <p className="text-xs opacity-80 mt-1">
            Click orange markers • Drag to rotate • Scroll to zoom • Right-click + drag to tilt
          </p>
          <p className="text-xs opacity-70 mt-1">
            Status: {terrainStatus}
          </p>
        </div>
      )}

      {isLoaded && (
        <button
          onClick={resetView}
          className="absolute top-4 right-4 bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-colors shadow-lg flex items-center gap-2"
          title="Reset to default Earth view"
        >
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="text-white"
          >
            <path 
              d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z" 
              fill="currentColor"
            />
          </svg>
          Reset View
        </button>
      )}
    </div>
  );
}
