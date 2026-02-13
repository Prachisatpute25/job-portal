#!/bin/bash

echo "🔧 Fixing Vite import errors..."
echo ""

# Clear Vite cache
echo "Clearing Vite cache..."
rm -rf node_modules/.vite .vite 2>/dev/null
echo "✅ Cache cleared"
echo ""

echo "🚀 Starting dev server..."
echo ""

npm run dev
