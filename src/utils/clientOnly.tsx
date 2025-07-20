import React, { useState, useEffect, ComponentType } from 'react';

// This is a higher-order component that ensures a component only renders on the client
// It's useful for components that use browser-only APIs like WebGL/Three.js
export function withClientOnly<P extends object>(
  Component: ComponentType<P>,
  LoadingComponent: React.ReactNode = null
) {
  return function ClientOnlyComponent(props: P) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
      setIsClient(true);
    }, []);

    if (!isClient) {
      return LoadingComponent;
    }

    return <Component {...props} />;
  };
}

// This is a simpler hook-based version for components that need client-side detection
export function useClientOnly() {
  const [isClient, setIsClient] = useState(false);
  
  useEffect(() => {
    setIsClient(true);
  }, []);
  
  return isClient;
}