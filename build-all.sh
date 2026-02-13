#!/bin/bash

# Build All Microservices Script

echo "=========================================="
echo "Building All Microservices"
echo "=========================================="

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to build a service
build_service() {
    local service_name=$1
    local service_dir=$2
    
    echo ""
    echo -e "${YELLOW}Building $service_name...${NC}"
    cd "$service_dir"
    
    if mvn clean install -DskipTests; then
        echo -e "${GREEN}✓ $service_name built successfully${NC}"
        cd ..
        return 0
    else
        echo -e "${RED}✗ $service_name build failed${NC}"
        cd ..
        return 1
    fi
}

# Track build status
failed_builds=()

# Build infrastructure services
echo ""
echo "Building Infrastructure Services"
echo "---------------------------------------------------"
build_service "Eureka Server" "eureka-server" || failed_builds+=("eureka-server")
build_service "API Gateway" "api-gateway" || failed_builds+=("api-gateway")

# Build microservices
echo ""
echo "Building Microservices"
echo "---------------------------------------------------"
build_service "User Service" "user-ms" || failed_builds+=("user-ms")
build_service "Job Service" "job-microservice" || failed_builds+=("job-microservice")
build_service "Company Service" "company-microservice" || failed_builds+=("company-microservice")
build_service "Application Service" "application-service" || failed_builds+=("application-service")

# Summary
echo ""
echo "=========================================="
echo "Build Summary"
echo "=========================================="

if [ ${#failed_builds[@]} -eq 0 ]; then
    echo -e "${GREEN}All services built successfully!${NC}"
    echo ""
    echo "Next steps:"
    echo "  1. Start services: ./start-all-services.sh"
    echo "  2. Or use Docker: docker-compose up -d"
    echo "  3. Check Eureka: http://localhost:8761"
    exit 0
else
    echo -e "${RED}The following services failed to build:${NC}"
    for service in "${failed_builds[@]}"; do
        echo -e "${RED}  ✗ $service${NC}"
    done
    echo ""
    echo "Please check the error messages above and fix the issues."
    exit 1
fi
