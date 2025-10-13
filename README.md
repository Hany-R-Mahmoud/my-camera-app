This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Build and test your changes:

bash
npm run build:static
npx cap sync
npx cap open android

npx serve out -p 3000

For development with live reload:

bash
npm run dev

# Test in browser first, then mobile

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

////////////////////////////////////////////////////////////////////////////

🔨 Build Steps (First Time & Production)
Step 1: Build for Web
bash

# Build static export for web

npm run build:static

# Test web version locally

npx serve out

# Visit: http://localhost:3000

Step 2: Build for Mobile/Android
bash

# Sync web assets to native projects

npx cap sync

# Open in Android Studio

npx cap open android

# In Android Studio:

# 1. Wait for Gradle sync to complete

# 2. Click "Run" button (green play icon)

# 3. Select your device/emulator

# 4. Click "OK" to build and install

Step 3: Build for iOS (macOS only)
bash

# Open in Xcode

npx cap open ios

# In Xcode:

# 1. Select your target device/simulator

# 2. Click "Run" button (play icon)

# 3. Wait for build and install

⚡ Development Workflow (Daily Coding)
Option 1: Live Reload (Recommended for Development)

Setup Live Reload :

bash

# Find your local IP address

# Windows: ipconfig

# Mac/Linux: ifconfig

# Look for something like 192.168.1.100

Update capacitor.config.ts for live reload :

typescript
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
appId: 'com.example.mycameraapp',
appName: 'MyCameraApp',
webDir: 'out',
server: {
url: 'http://YOUR_LOCAL_IP:3000', // Replace with your IP
cleartext: true
}
};

export default config;
Start Live Development :

bash

# Terminal 1: Start Next.js dev server

npm run dev

# Terminal 2: Sync and open mobile

npx cap sync
npx cap open android -l # or ios

# This should auto-detect your IP and setup live reload

npx cap run android --live-reload --external

# Your mobile app now updates automatically when you save code!

Option 2: Build & Test Cycle
bash

# Make your code changes, then:

npm run build:static
npx cap sync

# Test in Android Studio/Xcode

📱 Daily Development Commands
Quick Testing Commands:
bash

# Web testing

npm run dev # http://localhost:3000

# Mobile testing (with live reload)

npm run dev # Start dev server
npx cap run android -l --external # Android with live reload
npx cap run ios -l --external # iOS with live reload (macOS only)
Production Build Commands:
bash

# Complete production build

npm run build:static # Build web assets
npx cap sync # Sync to native projects
npx cap open android # Test final build
npx cap open ios # Test final build (macOS only)
🔄 Recommended Daily Workflow
For Active Development (Fastest):
Start once per session:

bash
npm run dev # Terminal 1
Open mobile once per session:

bash
npx cap open android # Terminal 2
Code & save - changes appear automatically on device! ⚡

For Testing Native Features:
After making native plugin changes:

bash
npm run build:static
npx cap sync
Restart app in Android Studio/Xcode

For Production Testing:
bash
npm run build:static
npx cap sync
npx cap open android

# Build and test final version

🛠️ Troubleshooting Commands
bash

# Clean build (if issues occur)

rm -rf out .next
npm run build:static
npx cap sync

# Reset native projects (nuclear option)

npx cap sync --force-copy

# Check Capacitor status

npx cap doctor
📋 Essential Package.json Scripts
Add these to your package.json for easier development :

json
{
"scripts": {
"dev": "next dev",
"build": "next build",
"build:static": "next build",
"cap:build": "npm run build:static && npx cap sync",
"cap:android": "npm run cap:build && npx cap open android",
"cap:ios": "npm run cap:build && npx cap open ios",
"cap:serve": "npx cap run android -l --external"
}
}
Now you can use:

npm run dev - Web development

npm run cap:android - Full Android build & open

npm run cap:serve - Android with live reload
