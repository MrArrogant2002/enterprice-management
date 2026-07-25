# About This App

## Overview

This is a **multi-role enterprise management application** built with Expo and React Native. It provides three distinct user portals—**User**, **Employee**, and **Admin**—each with tailored dashboards and functionality for different organizational roles.

The app demonstrates modern mobile development practices using TypeScript, responsive UI with NativeWind/Tailwind CSS, file-based routing, and role-based access control.

---

## Key Features

### 🧑 User Console
- Monitor personal usage metrics and preferences
- View personalized dashboard
- Access user-specific settings and data

### 👨‍💼 Employee Console
- Track individual goals and productivity metrics
- Manage assigned clients
- View performance data and work status
- Access employee-specific tools and resources

### 🛡️ Admin Console
- Control organization-wide revenue and financial data
- Manage user access and permissions
- Oversee all users and employees
- Access system-level analytics and controls

---

## Technology Stack

### Frontend Framework
- **Expo** (~54.0.19) - Cross-platform development framework
- **React Native** (0.81.5) - Native mobile UI framework
- **React** (19.1.0) - Core rendering library
- **Expo Router** (~6.0.13) - File-based routing with nested navigation

### Styling & UI
- **NativeWind** (^4.2.1) - Tailwind CSS for React Native
- **Tailwind CSS** (^3.4.18) - Utility-first CSS framework
- **React Navigation** - Tab and nested navigation support

### Language & Development
- **TypeScript** (~5.9.2) - Type-safe development
- **ESLint** (^9.25.0) - Code linting
- **Babel** - JavaScript transpiler

### Platform Support
- **Android** - Native Android app with adaptive icons
- **iOS** - Native iOS app with tablet support
- **Web** - Web version with static output

---

## Project Structure

```
my-app/
├── app/                          # App source code (file-based routing)
│   ├── _layout.tsx              # Root layout
│   ├── index.tsx                # Home/portal selection screen
│   ├── global.css               # Global styles
│   ├── login/                   # Login screens
│   │   ├── user.tsx
│   │   ├── employee.tsx
│   │   └── admin.tsx
│   └── dashboard/               # Dashboard screens
│       ├── user.tsx
│       ├── employee.tsx
│       └── admin.tsx
├── src/
│   └── data/                    # Credential data
│       ├── userCredentials.ts
│       ├── employeeCredentials.ts
│       └── adminCredentials.ts
├── assets/
│   └── images/                  # App icons and images
├── android/                     # Android native project
├── app.json                     # Expo app configuration
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── metro.config.js              # Metro bundler config
└── babel.config.js              # Babel configuration
```

---

## Getting Started

### Prerequisites
- Node.js and npm installed
- Expo CLI (optional but recommended)

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npx expo start
   ```

3. **Run on your platform:**
   - **Android Emulator:** Press `a` in the terminal
   - **iOS Simulator:** Press `i` in the terminal
   - **Web:** Press `w` in the terminal
   - **Expo Go:** Scan the QR code with the Expo Go app on your physical device

### Available Scripts

- `npm start` - Start the development server
- `npm run android` - Build and run on Android emulator/device
- `npm run ios` - Build and run on iOS simulator/device
- `npm run web` - Start web version
- `npm run lint` - Run ESLint to check code quality
- `npm run reset-project` - Reset to a blank project

---

## Authentication

The app includes role-based login screens with predefined credentials stored in:
- `src/data/userCredentials.ts`
- `src/data/employeeCredentials.ts`
- `src/data/adminCredentials.ts`

Each role has its own login page and dedicated dashboard.

---

## Development Notes

### File-Based Routing
This project uses Expo Router's file-based routing system. Routes are automatically generated from the file structure in the `app` directory.

### Styling
The app uses NativeWind, which brings Tailwind CSS utilities to React Native. All styling is done using Tailwind utility classes and the `global.css` file.

### Type Safety
Full TypeScript support with strict type checking ensures code reliability and better developer experience.

### Platform-Specific Configuration
- Android adaptive icons configured in `app.json`
- iOS tablet support enabled
- Web static output configured
- Edge-to-edge enabled for Android

---

## Features Highlights

✅ **Multi-role access control** - Different dashboards for different user types  
✅ **Cross-platform** - Works on Android, iOS, and Web  
✅ **Type-safe** - Built with TypeScript  
✅ **Modern UI** - Responsive design with Tailwind CSS  
✅ **File-based routing** - Automatic route generation  
✅ **Dark mode support** - Automatic theme detection  
✅ **Accessible** - Built with accessibility best practices  

---

## Future Enhancements

- Backend API integration for real data
- Authentication service integration (OAuth, JWT)
- Database setup for persistent data storage
- Advanced analytics and reporting features
- Push notifications
- Offline support with local caching
- Export functionality for reports

---

## Resources

- [Expo Documentation](https://docs.expo.dev/) - Official Expo guide
- [React Native Docs](https://reactnative.dev/) - React Native documentation
- [Expo Router Docs](https://docs.expo.dev/router/introduction/) - File-based routing guide
- [Tailwind CSS Docs](https://tailwindcss.com/docs) - Utility-first CSS framework
- [NativeWind Docs](https://www.nativewind.dev/) - Tailwind for React Native

---

## License

This project is part of the Skills development series.

---

**Last Updated:** 2026-07-25
