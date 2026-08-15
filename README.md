# Mobile Learning App — Project Evidence Build

This Expo/React Native project is intentionally organized so the implementation files map directly to the requested project evidence.

## Current implementation

- Signup with username, email, password, validation and error state
- Login with email/password, validation and error state
- Home screen with logo/header and navigation
- Detail screen with item information
- Favorites/Profile screen
- AsyncStorage persistence
- External API integration using JSONPlaceholder
- Settings menu and settings screen
- Local test notifications
- Notification configuration
- Nine user stories in `user-stories.md`

## Run

1. Install Node.js LTS.
2. Extract this project.
3. Open a terminal in the project folder.
4. Run:

```bash
npm install
npx expo start
```

5. Scan the QR code with Expo Go, or use an Android emulator.

Expo Router is used for file-based navigation. The current Expo documentation recommends `expo-router/entry` as the package entry point, and current Expo documentation lists SDK 57 as the latest stable SDK. Local notifications can be tested in Expo Go; remote push notifications require a development build on Android.

## Important notification note

This project demonstrates **local test notifications**. In the Notifications screen, press "Trigger Test Notification". On a physical device, grant notification permission when prompted.

For a production push-notification setup, use an EAS development build and configure push credentials.

## Evidence workflow

Capture the required screenshots after the app is running:

1. Login screen → `login_screen_evidence.png`
2. Trigger invalid login → `login_error.png`
3. Signup screen → `signup_screen_evidence.png`
4. Trigger invalid signup → `signup_error.png`
5. Home screen → `home-screen-evidence.png`
6. Home/menu icon → `evidence-detail-navigation.png` and `evidence-menu-icon.jpg`
7. Detail screen → `evidence-detail-screen.png`
8. Save favorite → local persistence evidence
9. API data → `evidence-api-ux.png`
10. Settings menu → `evidence-menu-items.jpg`
11. Settings screen → `evidence-settings-screen.png`
12. Notification configuration screen → `evidence-notification-configure.png`
13. Trigger notification → `evidence-notification-alert.png`

## GitHub submission mapping

- Repository → this repository root
- User stories → `user-stories.md`
- Signup → `app/signup.js`
- Login → `app/login.js`
- Home → `app/home.js`
- Detail → `app/detail.js`
- Local storage → `services/storage.js`
- API → `services/api.js`
- Settings menu → `app/settings-menu.js`
- Settings screen → `app/settings.js`
- Notifications → `services/notifications.js`

## Figma evidence

The repository contains `FIGMA_EVIDENCE.md` with the exact two Figma canvas layouts to create. Figma screenshots must be captured from the Figma application itself; the code cannot substitute for those screenshots.
