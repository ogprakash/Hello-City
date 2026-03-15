#!/bin/bash

# HelloCity APK Build Script
# This script generates a debug APK for sharing

PROJECT_DIR="/Users/prakashbhardwaj/projects/helloCity"
OUTPUT_DIR="$PROJECT_DIR/android/app/build/outputs/apk/debug"

echo "🚀 Starting Android Debug Build..."

cd "$PROJECT_DIR/android" || exit

# Clean and Build
./gradlew assembleDebug

if [ -f "$OUTPUT_DIR/app-debug.apk" ]; then
    echo "✅ Build Successful!"
    echo "📂 APK Location: $OUTPUT_DIR/app-debug.apk"
    echo ""
    echo "📲 To install on your phone:"
    echo "1. Connect your Android phone via USB."
    echo "2. Run: adb install $OUTPUT_DIR/app-debug.apk"
    echo "   (Or just copy the file to your phone and open it)."
    echo ""
    echo "🌐 To 'host' it for sharing:"
    echo "1. Go to https://appetize.io"
    echo "2. Upload 'app-debug.apk'"
    echo "3. Share the generated link with others to try the app in their browser!"
else
    echo "❌ Build Failed. Check the logs above."
fi
