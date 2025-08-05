const fs = require('fs');
const path = require('path');

// Create directory if it doesn't exist
const placeholderDir = path.join(__dirname, '../public/images/placeholders');
if (!fs.existsSync(placeholderDir)) {
  fs.mkdirSync(placeholderDir, { recursive: true });
}

// Generate HTML for a colored rectangle with text
const generatePlaceholderHTML = (width, height, text, color) => {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>${text}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      width: ${width}px;
      height: ${height}px;
      display: flex;
      align-items: center;
      justify-content: center;
      background-color: ${color};
      color: white;
      font-family: Arial, sans-serif;
      font-size: 24px;
      font-weight: bold;
      text-align: center;
      overflow: hidden;
    }
    .location {
      padding: 20px;
      max-width: 80%;
    }
  </style>
</head>
<body>
  <div class="location">${text}</div>
</body>
</html>
  `;
};

// List of locations with specific colors
const locations = [
  { name: 'tokyo', color: '#3B82F6' },      // blue
  { name: 'santorini', color: '#06B6D4' },  // cyan
  { name: 'iceland', color: '#10B981' },    // emerald
  { name: 'swiss', color: '#6366F1' },      // indigo
  { name: 'patagonia', color: '#8B5CF6' },  // violet
  { name: 'morocco', color: '#EC4899' },    // pink
  { name: 'norway', color: '#14B8A6' },     // teal
  { name: 'bali', color: '#F59E0B' },       // amber
  { name: 'scotland', color: '#6D28D9' },   // purple
  { name: 'nz', color: '#059669' },         // green
  { name: 'himalayas', color: '#4F46E5' },  // indigo
  { name: 'croatia', color: '#0EA5E9' }     // sky
];

// Generate placeholders for each location
locations.forEach(location => {
  // For each location, create 1-2 placeholder images
  for (let i = 1; i <= 2; i++) {
    if (i === 2 && ['swiss', 'patagonia', 'morocco', 'norway', 'bali', 'scotland', 'nz', 'himalayas', 'croatia'].includes(location.name)) {
      continue; // Only create one image for these locations
    }
    
    const filename = `${location.name}-${i}.html`;
    const filePath = path.join(placeholderDir, filename);
    
    const width = 1200;
    const height = 800;
    const text = `${location.name.toUpperCase()} ${i}`;
    
    fs.writeFileSync(filePath, generatePlaceholderHTML(width, height, text, location.color));
    console.log(`Created placeholder: ${filename}`);
  }
});

console.log('All placeholder HTML files have been generated in public/images/placeholders/');
console.log('You can open these in a browser and save as images, or use a tool to convert them to JPG/PNG files.');