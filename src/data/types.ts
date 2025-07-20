export interface Location {
  id: string;
  name: string;
  coordinates: [number, number]; // [lat, lng]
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