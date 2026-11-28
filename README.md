# TaskApp

A task-list app built with **React Native CLI** and TypeScript. Each user signs in with Firebase Authentication and keeps a separate task list on the device. The app also includes a small **Kotlin native module** that reads the device name.

The interface is in Arabic.

| Login | Tasks | Profile |
|---|---|---|
| ![Login](docs/login.png) | ![Tasks](docs/tasks.png) | ![Profile](docs/profile.png) |

## Features

- Email and password sign-up, sign-in and sign-out with Firebase Authentication
- The session is restored when the app restarts
- Add, edit, complete and delete tasks, with a confirmation before deleting and input cleaning (extra spaces are removed, empty tasks are ignored)
- Tasks are saved on the device with AsyncStorage, **separately for each user**
- Import sample tasks from [DummyJSON](https://dummyjson.com) with a button, with loading and error states and no duplicates when importing twice. The app keeps the ids and the done state from the API, and shows the five known titles in Arabic through a small dictionary
- "Forgot password" on the login screen: Firebase sends a reset link to the user's email
- Account settings: change the email and the password (the current password is required to confirm the change)
- Task details screen
- Android native module (Kotlin) that shows the device name on the home screen
- Accessibility labels on the checkbox and delete buttons

## Tech stack

| Area | Tools |
|---|---|
| App | React Native 0.88, TypeScript |
| Navigation | React Navigation (native stack) |
| Auth | React Native Firebase (`app`, `auth`) |
| Storage | `@react-native-async-storage/async-storage` |
| Native code | Kotlin (`DeviceModule`, Android only) |
| Tests | Jest, React Native Testing Library |
| Quality | ESLint, Prettier, `tsc` |

## Project structure

```
App.tsx                 Composes the app
src/
  navigation/           RootNavigator and route types
  screens/              Home, Details, Login, Profile
  components/           LogoutButton, TaskItem
  hooks/                useAuthState, useTasks, useDeviceName
  services/             authService (Firebase calls and error messages)
  types/                Task type
  theme/                Colors
__tests__/              Jest tests
android/                Android project, including the Kotlin module
```

## Getting started

### Requirements

- Node.js 22.11 or newer
- JDK 17 or newer
- Android Studio with the Android SDK and NDK (see `android/build.gradle` for the exact versions)
- An Android emulator or a phone with USB debugging

Follow the official [React Native environment setup](https://reactnative.dev/docs/set-up-your-development-environment) if something is missing.

### 1. Install dependencies

```bash
npm install
```

### 2. Set up Firebase

The real `android/app/google-services.json` is **not committed**, because it holds the configuration of a specific Firebase project. Create your own:

1. Create a project in the [Firebase console](https://console.firebase.google.com).
2. Add an **Android app**. Use the `applicationId` from `android/app/build.gradle` as the package name.
3. In **Authentication, Sign-in method**, enable **Email/Password**.
4. Download `google-services.json` and place it in `android/app/`.

`android/app/google-services.example.json` shows the shape of the file.

### 3. Run the app

Start Metro in one terminal:

```bash
npm start
```

Run the app on a connected device or emulator from another terminal:

```bash
npm run android
```

Check that a device is connected with `adb devices`.

## Tests and checks

```bash
npm test                 # Jest
npm run lint             # ESLint
npx tsc --noEmit         # Type check
```

The tests cover:

- Login screen rendering, empty-field validation and the friendly message for a wrong password
- Adding a task (including cleaning spaces), ignoring empty input, deleting and completing tasks
- Fetch failures (network error and server error)
- Importing twice without duplicate tasks
- Mapping of the API response and the Arabic translation of the known titles
- The import request goes to the expected endpoint (`https://dummyjson.com/todos?limit=5`)

Firebase and AsyncStorage are replaced with mocks in `jest.setup.js`, so the tests run without a device or a network.

## Notes and known limitations

- **Android only.** The Kotlin `DeviceModule` and the Firebase setup exist for Android. On iOS the device name falls back to "unknown", and Firebase would need `GoogleService-Info.plist` and native setup.
- **Tasks live on the device.** They are not synced to a server, so signing in on another phone shows a fresh list.
- **Arabic titles for imported tasks come from a small dictionary** that covers the five titles the API currently returns. Any other title is shown exactly as the API returns it.
- **Firebase BoM is pinned to 34.19.0** in `android/build.gradle`. The default Firebase version (35) ships Kotlin 2.4 metadata, which the Kotlin 2.2 compiler used by this React Native version cannot read. Remove the override once the project moves to Kotlin 2.3 or newer.
- **Build runs out of memory?** The C++ build compiles every CPU architecture by default. Set `reactNativeArchitectures` in `android/gradle.properties` to one value (for example `arm64-v8a` for a phone or `x86_64` for an emulator).
- Not implemented yet: an empty-list message.

## What I learned

- **A library version conflict.** After setting up Firebase, the build failed because the default Firebase Android library was built with a newer Kotlin version (2.4) than the one my project uses (2.2). Instead of upgrading Kotlin, I pinned an older Firebase BoM (34.19.0), and the build worked.
- **State in React is a snapshot.** `setTasks([...tasks, task])` reads the value from the current render, so two updates in a row inside the same function overwrite each other and only the last one is kept. `setTasks(prev => ...)` always starts from the latest state, so both updates are kept.
- **`finally` always runs.** Code in `finally` runs whether the `try` block succeeds or fails. I use it to set the `loaded` flag after reading the storage, so a failed read can never block saving.