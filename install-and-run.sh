#!/bin/bash

# Exit on error
set -e

echo "Installing dependencies..."
npm install

echo "Generating placeholder images..."
node scripts/generate-placeholders.js

echo "Starting development server..."
npm run dev