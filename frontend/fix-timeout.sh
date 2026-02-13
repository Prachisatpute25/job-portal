#!/bin/bash

echo "🔧 Fixing Vite timeout error..."
echo ""

# Step 1: Kill any running Vite processes
echo "1️⃣ Stopping Vite processes..."
pkill -f "vite" 2>/dev/null || true
pkill -f "node.*vite" 2>/dev/null || true
sleep 2

# Step 2: Clear all caches
echo "2️⃣ Clearing caches..."
rm -rf node_modules/.vite
rm -rf .vite
rm -rf dist
rm -rf node_modules/.cache

# Step 3: Check disk space
echo "3️⃣ Checking disk space..."
df -h | grep -E "Filesystem|/dev/disk"

# Step 4: Clear system cache (optional)
echo "4️⃣ Clearing npm cache..."
npm cache clean --force 2>/dev/null || true

echo ""
echo "✅ Cleanup complete!"
echo ""
echo "Now restart the dev server:"
echo "  npm run dev"
echo ""
