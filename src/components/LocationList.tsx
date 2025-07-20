import React from 'react';
import { ChevronRight } from 'lucide-react';
import { Location } from '@/data/types';

interface LocationListProps {
  locations: Location[];
  onLocationSelect: (location: Location) => void;
  activeLocation: Location | null;
}

const LocationList: React.FC<LocationListProps> = ({ 
  locations, 
  onLocationSelect,
  activeLocation
}) => {
  return (
    <div className="w-80 bg-black/20 backdrop-blur-sm border-r border-white/20 p-8 overflow-y-auto">
      <h2 className="text-2xl font-bold text-white mb-8 tracking-wide">LOCATIONS</h2>
      <div className="space-y-4">
        {locations.map((location) => (
          <div
            key={location.id}
            className={`group cursor-pointer p-4 rounded-lg transition-all duration-300 border ${
              activeLocation?.id === location.id
                ? 'bg-white/15 border-cyan-300/40'
                : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20'
            }`}
            onClick={() => onLocationSelect(location)}
          >
            <div className="flex items-center justify-between">
              <span className={`font-medium tracking-wide transition-colors duration-300 ${
                activeLocation?.id === location.id
                  ? 'text-cyan-300'
                  : 'text-white group-hover:text-cyan-300'
              }`}>
                {location.name}
              </span>
              <ChevronRight className={`w-4 h-4 transition-all duration-300 ${
                activeLocation?.id === location.id
                  ? 'text-cyan-300 transform translate-x-1'
                  : 'text-white/60 group-hover:text-cyan-300 group-hover:transform group-hover:translate-x-1'
              }`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LocationList;