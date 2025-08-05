export interface Location {
  id: string;
  name: string;
  country: string;
  coordinates: [number, number]; // [lat, lng]
  image: string; // Primary image for gallery view
  description?: string; // Optional description for gallery view
  photos: Photo[];
}

export interface Photo {
  id: string;
  url: string;
  title: string;
  description?: string;
  captureDate: string;
  camera?: string;
  settings?: string;
}