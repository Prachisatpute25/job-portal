#!/bin/bash

echo "=========================================="
echo "Disk Space Cleanup Script"
echo "=========================================="

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check current disk usage
echo -e "${YELLOW}Current disk usage:${NC}"
df -h / | grep -v Filesystem

echo ""
echo -e "${YELLOW}Starting cleanup...${NC}"
echo ""

# 1. Clean npm cache
echo "1. Cleaning npm cache..."
npm cache clean --force 2>/dev/null
echo -e "${GREEN}✓ npm cache cleaned${NC}"

# 2. Remove node_modules from frontend (will reinstall)
echo "2. Removing frontend/node_modules..."
rm -rf frontend/node_modules
echo -e "${GREEN}✓ frontend/node_modules removed${NC}"

# 3. Clean Maven target directories
echo "3. Cleaning Maven target directories..."
find . -name "target" -type d -exec rm -rf {} + 2>/dev/null
echo -e "${GREEN}✓ Maven targets cleaned${NC}"

# 4. Clean logs
echo "4. Cleaning log files..."
rm -rf logs/*.log 2>/dev/null
echo -e "${GREEN}✓ Log files cleaned${NC}"

# 5. Clean system temp files (requires sudo)
echo "5. Cleaning system temp files..."
echo -e "${YELLOW}This may require your password...${NC}"
sudo rm -rf /tmp/* 2>/dev/null
echo -e "${GREEN}✓ Temp files cleaned${NC}"

# 6. Empty trash
echo "6. Emptying trash..."
rm -rf ~/.Trash/* 2>/dev/null
echo -e "${GREEN}✓ Trash emptied${NC}"

echo ""
echo -e "${YELLOW}Disk usage after cleanup:${NC}"
df -h / | grep -v Filesystem

echo ""
echo -e "${GREEN}=========================================="
echo "Cleanup complete!"
echo "==========================================${NC}"
echo ""
echo "Next steps:"
echo "1. Try installing frontend dependencies again:"
echo "   cd frontend && npm install"
echo ""
echo "If still out of space, consider:"
echo "- Removing unused applications"
echo "- Clearing Downloads folder"
echo "- Using Disk Utility to check for large files"
