# Ankur Prasad Photography Portfolio

An interactive photography portfolio website featuring a 3D globe interface to explore photos from around the world.

## Features

- Interactive landing page with dynamic text transition
- 3D globe visualization using Three.js and React Three Fiber
- Location-based photo organization
- Smooth transitions and animations
- Glass morphism design aesthetic

## Project Structure

```
src/
├── app/                    # Next.js app router files
├── components/             # React components
│   ├── PhotographyPortfolio.tsx  # Main component
│   ├── LandingPage.tsx     # Landing page view
│   ├── GlobeView.tsx       # 3D globe view
│   ├── Globe.tsx           # Three.js globe implementation
│   ├── LocationList.tsx    # Location sidebar
│   ├── PhotoViewer.tsx     # Photo viewing overlay
│   └── ui/                 # UI elements
├── hooks/                  # Custom React hooks
│   ├── useGlobeControls.ts # Globe rotation/zoom controls
│   └── usePhotoTransition.ts # Photo transition effects
├── data/                   # Data structures and mock data
│   ├── locations.ts        # Location and photo data
│   └── types.ts            # TypeScript interfaces
├── utils/                  # Utility functions
│   └── animations.ts       # GSAP animation utilities
└── styles/                 # Global styles
    └── globals.css         # Tailwind CSS imports and global styles
```

## Getting Started

1. **Install dependencies:**
   ```
   npm install
   ```

2. **Run the development server:**
   ```
   npm run dev
   ```

3. **Open [http://localhost:3000](http://localhost:3000) in your browser**

## Placeholder Images

This project uses placeholder images for demonstration purposes. To use real photos:

1. Add your photos to the `/public/images/` directory
2. Update the photo URLs in `src/data/locations.ts`

## Next Steps and Future Enhancements

- Add satellite imagery to the globe
- Implement responsive design for mobile devices
- Add smooth camera transitions between locations
- Create a photo gallery view for each location
- Add filtering options for photos
- Implement search functionality
- Add i18n support for multiple languages