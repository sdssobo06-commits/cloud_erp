#!/bin/bash

# Health check script for Cloud ERP application

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Configuration
APP_URL="${APP_URL:-http://localhost:3000}"
TIMEOUT=5
RETRIES=3

echo "🏥 Health Check for Cloud ERP"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Function to check HTTP endpoint
check_http() {
    local url=$1
    local attempt=1
    
    while [ $attempt -le $RETRIES ]; do
        echo -n "Attempt $attempt/$RETRIES: Checking $url... "
        
        response=$(curl -s -o /dev/null -w "%{http_code}" --connect-timeout $TIMEOUT "$url" 2>/dev/null || echo "000")
        
        if [ "$response" = "200" ]; then
            echo -e "${GREEN}✅ OK (Status: $response)${NC}"
            return 0
        else
            echo -e "${YELLOW}⚠️  Status: $response${NC}"
            attempt=$((attempt + 1))
            sleep 2
        fi
    done
    
    return 1
}

# Function to check Docker containers
check_docker() {
    echo -e "\n📦 Docker Containers:"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    
    if ! command -v docker &> /dev/null; then
        echo -e "${YELLOW}⚠️  Docker not found${NC}"
        return 1
    fi
    
    containers=$(docker-compose ps -q)
    if [ -z "$containers" ]; then
        echo -e "${RED}❌ No containers running${NC}"
        return 1
    fi
    
    docker-compose ps
    
    if docker-compose ps | grep -q "Up"; then
        echo -e "${GREEN}✅ Containers are running${NC}"
        return 0
    else
        echo -e "${RED}❌ Containers not healthy${NC}"
        return 1
    fi
}

# Function to check disk space
check_disk() {
    echo -e "\n💾 Disk Space:"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    
    usage=$(df -h . | awk 'NR==2 {print $5}' | sed 's/%//')
    
    if [ "$usage" -gt 80 ]; then
        echo -e "${RED}❌ Disk usage: ${usage}% (CRITICAL)${NC}"
        return 1
    elif [ "$usage" -gt 60 ]; then
        echo -e "${YELLOW}⚠️  Disk usage: ${usage}% (WARNING)${NC}"
        return 0
    else
        echo -e "${GREEN}✅ Disk usage: ${usage}%${NC}"
        return 0
    fi
}

# Function to check memory
check_memory() {
    echo -e "\n🧠 Memory Usage:"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    
    if docker-compose ps -q | grep -q .; then
        docker stats --no-stream --format "table {{.Container}}\t{{.MemUsage}}"
    else
        echo -e "${YELLOW}⚠️  No running containers${NC}"
    fi
}

# Main execution
check_http "$APP_URL"
http_status=$?

check_docker
docker_status=$?

check_disk
disk_status=$?

check_memory

echo -e "\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# Final status
if [ $http_status -eq 0 ] && [ $docker_status -eq 0 ]; then
    echo -e "${GREEN}✅ System is healthy!${NC}"
    exit 0
else
    echo -e "${RED}❌ System has issues - see above${NC}"
    exit 1
fi
