#!/bin/bash

set -e

echo "🚀 Deploying Cloud ERP Application..."

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check required environment variables
if [ -z "$DOCKER_REGISTRY" ]; then
    echo -e "${YELLOW}⚠️  DOCKER_REGISTRY not set, using ghcr.io${NC}"
    DOCKER_REGISTRY="ghcr.io"
fi

if [ -z "$IMAGE_NAME" ]; then
    echo -e "${YELLOW}⚠️  IMAGE_NAME not set${NC}"
    read -p "Enter image name (e.g., your-org/cloud-erp): " IMAGE_NAME
fi

IMAGE_TAG="${DOCKER_REGISTRY}/${IMAGE_NAME}:latest"

echo -e "${BLUE}🔨 Building Docker image: ${IMAGE_TAG}${NC}"
docker build -t "$IMAGE_TAG" .

echo -e "${BLUE}📤 Pushing to registry...${NC}"
docker push "$IMAGE_TAG"

echo -e "${BLUE}🚀 Stopping existing container...${NC}"
docker-compose down || true

echo -e "${BLUE}🚀 Starting new container...${NC}"
docker-compose up -d

echo -e "${GREEN}✅ Deployment completed!${NC}"
echo -e "${GREEN}🌐 Application available at: https://localhost${NC}"

# Show container status
echo -e "${BLUE}📊 Container status:${NC}"
docker-compose ps

echo -e "${BLUE}📋 Recent logs:${NC}"
docker-compose logs --tail=20 app
