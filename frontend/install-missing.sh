#!/bin/bash

echo "=========================================="
echo "Installing Missing Packages"
echo "=========================================="

echo "Installing react-query and other dependencies..."
npm install react-query@3.39.3 zustand@4.4.7 react-hook-form@7.48.2 react-toastify@9.1.3 lucide-react@0.294.0 date-fns@2.30.0 clsx@2.0.0

echo ""
echo "Checking installation..."
if [ -d "node_modules/react-query" ]; then
    echo "✅ react-query installed"
else
    echo "❌ react-query not installed"
fi

if [ -d "node_modules/zustand" ]; then
    echo "✅ zustand installed"
else
    echo "❌ zustand not installed"
fi

if [ -d "node_modules/react-toastify" ]; then
    echo "✅ react-toastify installed"
else
    echo "❌ react-toastify not installed"
fi

echo ""
echo "=========================================="
echo "Installation complete!"
echo "=========================================="
echo ""
echo "Now run: npm run dev"
