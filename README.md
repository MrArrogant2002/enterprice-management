# Enterprise Management App

A multi-role enterprise management app built with Expo and React Native. It has three separate portals, **User**, **Employee** and **Admin**, each with its own login screen and dashboard. It runs on Android, iOS and the web from one TypeScript codebase.

## Features

| Portal | What it shows |
|---|---|
| User | Personal usage metrics, preferences and settings |
| Employee | Goals, productivity metrics and assigned clients |
| Admin | Organization revenue, user access and system-level analytics |

- File-based routing with Expo Router (`app/login/*` and `app/dashboard/*`)
- Tailwind-style styling through NativeWind
- Role-based access: each portal only accepts accounts for its own role

## Tech stack

Expo 54 · React Native 0.81 · React 19 · Expo Router 6 · NativeWind 4 · TypeScript 5.9

## Run it

```bash
npm install
npx expo start
```

Then press `a` for Android, `i` for iOS or `w` for the web, or scan the QR code with Expo Go.

## Demo accounts

Login checks run against fictional demo accounts in [`src/data/`](src/data/) (`*Credentials.ts`, one file per role). There is no backend. These accounts exist only to demonstrate the role-based flow. Do not reuse this pattern for real authentication.

## Project structure

```text
app/
  index.tsx            portal selection screen
  login/               user, employee and admin login screens
  dashboard/           user, employee and admin dashboards
src/data/              demo accounts for each role
```

More detail is in [ABOUT.md](ABOUT.md).
