#!/bin/bash
set -e
cd "$(dirname "$0")"

echo "Building portfolio..."
npm run build

echo ""
echo "Starting local server at http://localhost:3000"
echo "Press Ctrl+C to stop."
echo ""

npm run preview
