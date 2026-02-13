#!/bin/bash

echo "🔄 Restarting Vite dev server..."

# Kill any existing Vite processes
pkill -f "vite" 2>/dev/null || true

# Clear Vite cache
rm -rf node_modules/.vite 2>/dev/null || true

echo "✅ Cache cleared"
echo "🚀 Starting dev server..."
echo ""
echo "Run: npm run dev"
