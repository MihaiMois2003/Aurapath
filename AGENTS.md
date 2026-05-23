# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ before writing any code.

## Cursor Cloud specific instructions

This is an Expo SDK 54 React Native app ("Sparked") with web support. Node 22 and npm are used.

### Running the app

- **Web (headless VM):** `npx expo start --web --port 8081` — opens at http://localhost:8081
- **TypeScript check:** `npx tsc --noEmit`
- There is no ESLint or test runner configured yet. The only lint check is TypeScript.

### Key notes

- The lockfile is `package-lock.json` — always use `npm` (not yarn/pnpm).
- Web deps (`react-dom`, `react-native-web`) are already in `package.json`; `npm install` is sufficient.
- No backend, database, or external services are required.
- Hot reload works automatically when the dev server is running in web mode.
