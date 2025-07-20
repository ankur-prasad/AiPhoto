import React from 'react';
import { X, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { Photo } from '@/data/types';

interface PhotoViewerProps {
  photo: Photo;
  onClose: () => void;
  onNext: () => void;
  onPrevious: () => void;
  hasNext: boolean;
  hasPrevious: boolean;
}

const PhotoViewer: React.FC<PhotoViewerProps> = ({
  photo,
  onClose,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious
}) => {
  const [showInfo, setShowInfo] = React.useState(false);

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50">
      {/* Photo */}
      <div className="relative max-w-5xl max-h-[80vh]">
        <img 
          src={photo.url} 
          alt={photo.title} 
          className="max-w-full max-h-[80vh] object-contain"
        />
        
        {/* Navigation buttons */}
        <div className="absolute inset-x-0 bottom-0 flex justify-between p-4">
          <button
            onClick={onPrevious}
            disabled={!hasPrevious}
            className={`p-3 rounded-full ${hasPrevious ? 'bg-white/10 hover:bg-white/20 cursor-pointer' : 'bg-white/5 cursor-not-allowed'} backdrop-blur-sm transition-all duration-300`}
          >
            <ChevronLeft className="text-white w-6 h-6" />
          </button>
          
          <div className="flex space-x-4">
            <button
              onClick={() => setShowInfo(!showInfo)}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 cursor-pointer"
            >
              <Info className="text-white w-6 h-6" />
            </button>
            
            <button
              onClick={onClose}
              className="p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all duration-300 cursor-pointer"
            >
              <X className="text-white w-6 h-6" />
            </button>
          </div>
          
          <button
            onClick={onNext}
            disabled={!hasNext}
            className={`p-3 rounded-full ${hasNext ? 'bg-white/10 hover:bg-white/20 cursor-pointer' : 'bg-white/5 cursor-not-allowed'} backdrop-blur-sm transition-all duration-300`}
          >
            <ChevronRight className="text-white w-6 h-6" />
          </button>
        </div>
      </div>
      
      {/* Photo info overlay */}
      {showInfo && (
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-black/70 backdrop-blur-md">
          <h2 className="text-2xl font-bold text-white">{photo.title}</h2>
          {photo.description && (
            <p className="text-white/80 mt-2">{photo.description}</p>
          )}
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-white/70">
            <div>
              <span className="font-semibold">Date: </span>
              {photo.captureDate}
            </div>
            {photo.camera && (
              <div>
                <span className="font-semibold">Camera: </span>
                {photo.camera}
              </div>
            )}
            {photo.settings && (
              <div>
                <span className="font-semibold">Settings: </span>
                {photo.settings}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default PhotoViewer;