#!/bin/bash

echo "=========================================="
echo "Frontend Fix - Running from frontend folder"
echo "=========================================="

echo "Step 1: Cleaning up..."
rm -rf node_modules package-lock.json
npm cache clean --force

echo ""
echo "Step 2: Current disk space:"
df -h | grep disk3 | head -1

echo ""
echo "Step 3: Installing dependencies..."
echo "This may take a few minutes..."

npm install --prefer-offline --no-audit --no-fund --legacy-peer-deps

echo ""
echo "Step 4: Checking if vite is installed..."
if [ -f "node_modules/.bin/vite" ]; then
    echo "✅ SUCCESS! Vite is installed."
    echo ""
    echo "You can now run:"
    echo "  npm run dev"
    echo ""
    echo "Then open: http://localhost:3000"
else
    echo "❌ Vite not installed. Need more disk space."
    echo ""
    echo "Free up more space:"
    echo "  1. rm -rf ~/Downloads/*"
    echo "  2. rm -rf ~/.Trash/*"
    echo "  3. Then run this script again"
fi

echo ""
echo "Final disk space:"
df -h | grep disk3 | head -1
