#!/bin/bash

set -e

echo "🏗️  Building Cloud ERP Application..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${BLUE}📦 Installing dependencies...${NC}"
    npm ci --legacy-peer-deps
fi

# Clean previous builds
echo -e "${BLUE}🧹 Cleaning previous builds...${NC}"
rm -rf dist .output

# Build the application
echo -e "${BLUE}🔨 Building application...${NC}"
npm run build

echo -e "${GREEN}✅ Build completed successfully!${NC}"
echo -e "${GREEN}📦 Output directory: ./dist and ./.output${NC}"
