#!/bin/bash

# Create the directory
mkdir -p public/images/earth

# Download Earth textures
echo "Downloading Earth texture files..."

# Earth daymap - using a lower resolution version that's faster to download
curl -o public/images/earth/earth_daymap.jpg https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Nasa_blue_marble.jpg/1200px-Nasa_blue_marble.jpg

# Earth bump map - using a texture that's more likely to be available
curl -o public/images/earth/earth_bump.jpg https://svs.gsfc.nasa.gov/vis/a000000/a002900/a002915/bluemarble-bump-2k.jpg || \
  curl -o public/images/earth/earth_bump.jpg https://upload.wikimedia.org/wikipedia/commons/5/56/Displacement_map_for_Earth_elevation.jpg

# Earth specular map (using a placeholder)
curl -o public/images/earth/earth_specular.jpg https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Earth-elevation-map.jpg/1200px-Earth-elevation-map.jpg || \
  curl -o public/images/earth/earth_specular.jpg https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Earthmap720x360_grid.jpg/1200px-Earthmap720x360_grid.jpg

# Earth normal map (using a placeholder)
curl -o public/images/earth/earth_normal.jpg https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Nasa_blue_marble.jpg/1200px-Nasa_blue_marble.jpg

# Earth cloud map - using a texture that's more likely to be available
curl -o public/images/earth/earth_clouds.png https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Earth_clouds_NASA.jpg/1200px-Earth_clouds_NASA.jpg || \
  curl -o public/images/earth/earth_clouds.png https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Clouds_Earth_NASA.jpg/1200px-Clouds_Earth_NASA.jpg

echo "Download completed!"