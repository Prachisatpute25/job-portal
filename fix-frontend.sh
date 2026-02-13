#!/bin/bash

echo "=========================================="
echo "Frontend Quick Fix Script"
echo "=========================================="

cd frontend

echo "Step 1: Cleaning up..."
rm -rf node_modules package-lock.json
npm cache clean --force

echo ""
echo "Step 2: Checking disk space..."
df -h | grep disk3 | head -1

echo ""
echo "Step 3: Using minimal package.json..."
if [ -f "package-minimal.json" ]; then
    cp package.json package-full.json
    cp package-minimal.json package.json
    echo "✓ Using minimal dependencies"
fi

echo ""
echo "Step 4: Installing minimal dependencies..."
npm install --prefer-offline --no-audit --no-fund

echo ""
echo "Step 5: Checking if vite is installed..."
if [ -f "node_modules/.bin/vite" ]; then
    echo "✓ Vite installed successfully!"
    echo ""
    echo "You can now run:"
    echo "  cd frontend"
    echo "  npm run dev"
else
    echo "✗ Vite not installed. Try freeing more disk space."
    echo ""
    echo "To free more space:"
    echo "  1. Empty your Downloads folder"
    echo "  2. Empty Trash"
    echo "  3. Remove unused applications"
    echo "  4. Run: sudo rm -rf /tmp/*"
fi

echo ""
echo "Current disk space:"
df -h | grep disk3 | head -1
