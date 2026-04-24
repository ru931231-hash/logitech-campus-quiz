#!/bin/bash

# Port to check
PORT=5173

echo "🚀 Starting Logitech Quiz Web App..."

# 1. Kill any process occupying the port
echo "🔍 Checking port $PORT..."
PID=$(lsof -t -i:$PORT)
if [ -n "$PID" ]; then
    echo "⚠️ Port $PORT is occupied by PID: $PID. Killing it..."
    kill -9 $PID
    sleep 1
else
    echo "✅ Port $PORT is free."
fi

# 2. Check for node_modules and environment
if [ ! -d ".node_env" ]; then
    echo "❄️  Installing Node.js via Conda..."
    conda create -y -p ./.node_env -c conda-forge nodejs
fi

# Define local paths
LOCAL_NPM="./.node_env/bin/npm"

if [ ! -d "node_modules" ]; then
    echo "📦 node_modules not found. Installing dependencies..."
    $LOCAL_NPM install
else
    echo "✅ node_modules found. Skipping install."
fi

# 3. Start the development server
echo "⚡ Starting Vite dev server..."

# Detect local IP
IP_ADDR=$(ipconfig getifaddr en0 || ipconfig getifaddr en1 || echo "unknown")

echo "🔗 Local URL: http://localhost:5173"
if [ "$IP_ADDR" != "unknown" ]; then
    echo "📱 Mobile URL: http://$IP_ADDR:5173"
    echo "💡 Note: Make sure your phone and Mac are on the same Wi-Fi!"
else
    echo "🔗 URL will appear below"
fi

$LOCAL_NPM run dev
