#!/bin/bash

echo "Setting up TypeScript Basics CLI Game...🚀"

# Check if Node.js is installed
if ! command -v node &>/dev/null; then
	echo "❌ Node.js is not installed. Please install Node.js first."
	echo "->  Visit: https://nodejs.org"
	exit 1
fi

# Check if npm is installed
if ! command -v npm &>/dev/null; then
	echo "❌ npm is not installed. Please install npm first."
	exit 1
fi

echo "✅ Node.js and npm are installed"

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
	echo "❌ Failed to install dependencies"
	exit 1
fi

# Build the project
echo "🛠️ Building TypeScript project..."
npm run build

if [ $? -ne 0 ]; then
	echo "❌ Failed to build project"
	exit 1
fi

echo "✅ Build completed successfully"

echo "✅ Setup completed!"
echo "🎮 Run with: npm start"

echo ""
echo "🎉 Setup complete! Start learning TypeScript:"
echo "   npm start           # Start the game"
echo "   npm run dev         # Development mode"
echo ""
echo "📚 Available commands:"
echo "   npm run --help     # Show help (if installed globally)"
echo "   npm run --level 3  # Start from level 3"
echo "   npm run --stats    # Start the game from level 1"
echo ""
echo "Happy learning! 🚀"
