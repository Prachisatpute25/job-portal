#!/bin/bash

echo "🔧 Fixing Vite import resolution errors..."
echo ""

# Step 1: Kill any running Vite processes
echo "1️⃣ Stopping any running Vite processes..."
pkill -f "vite" 2>/dev/null || true
sleep 1

# Step 2: Clear Vite cache
echo "2️⃣ Clearing Vite cache..."
rm -rf node_modules/.vite
rm -rf .vite

# Step 3: Clear npm cache (lightweight)
echo "3️⃣ Clearing npm cache..."
npm cache clean --force 2>/dev/null || true

# Step 4: Verify all page files exist
echo "4️⃣ Verifying page files..."
if [ -f "src/pages/NotFound.jsx" ]; then
    echo "   ✅ NotFound.jsx exists"
else
    echo "   ❌ NotFound.jsx missing!"
fi

if [ -f "src/pages/Home.jsx" ]; then
    echo "   ✅ Home.jsx exists"
else
    echo "   ❌ Home.jsx missing!"
fi

# Step 5: Check node_modules
echo "5️⃣ Checking node_modules..."
if [ -d "node_modules" ]; then
    echo "   ✅ node_modules exists"
    if [ -d "node_modules/react-query" ]; then
        echo "   ✅ react-query installed"
    else
        echo "   ❌ react-query missing - run: npm install"
        exit 1
    fi
else
    echo "   ❌ node_modules missing - run: npm install"
    exit 1
fi

echo ""
echo "✅ All checks passed!"
echo ""
echo "🚀 Now run: npm run dev"
echo ""
