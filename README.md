# UNSW Quest

UNSW Quest is a mobile application for UNSW student accommodation residents. The app will feature interactive scavenger hunts, access to UNSW academic and service resources, an event calendar with attendance tracking and invitation features, as well as room cleaning and laundry trackers for residents. Students will be able to enjoy two UNSW-themed mini-games, including QuestMate and Campus Close-Up, with leaderboards highlighting both college and individual achievements. Additional capabilities include compatibility with Android and iOS, offline mode, and a responsive design that adapts to different screen sizes. Integration with academic systems or desktop platforms will not be included.

## Git Practices

Commits should be written in conventional commit format `[JIRA ticket] [type]([Optional: fe/be]): [summary]`. The summary should be written in present tense as if its a command.

Feature branches should be named `[JIRA ticket]-[summary]`. These should be merged into `development` where every week we merge `development` into `main` as a new release.

## Directroy Structure

`app/` is routing for different pages/tabs in the app.

`components/` are components shared across different pages and created by us.

`components/library/` are library components that are apart of gluestack.

`config/` are the config files for altering parameters of UNSW Quest.

`constants/` contains different constants used across the codebase.

`features/` includes directories for each page in the app. Each directory then contains components and layouts only relevant for that page.

`functions/` is a seperate NodeJS codebase that contains severside functions run on firebase.

`services/` contains the helper functions that interact with firebase. Each service is directly related to a particular type of object stored in firebase. For example, the `UserService.ts` functions are used to perform CRUD operations on `users` in firestore.

`types/` contains interfaces for our data models that are stored in firebase to be integrated with the frontend.

`utils/` contains utility function used across the code base for both frontend components as well as the firebase helpers

## Code Style

JSDocs should be used for all helper functions.

Code can be formatted through prettier by running `npm run format`.

Linting can be checked through eslint by running `npm run lint`.

## Running UNSW Quest

### To use the Expo Go app (Android and iOS)

Install the Expo Go app on your mobile device from either the [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) or [Apple App Store](https://apps.apple.com/app/expo-go/id982107779).

This will not work with Docker so you must run the project locally through:

```
npm i && npm run start
```

Ensure your mobile device and computer are on the same network and scan the QR code that appears in the terminal.

### To use the IOS emulator (macOS only)

Install the latest version of Xcode from the App Store, then install the iOS simulator by going to Xcode > Settings > Platforms and downloading the latest iOS simulator.

Install the expo go app onto the simulator by running the project locally once:

```
npm i && npm run ios
```

Run the docker container:

```
docker compose up
```

Go into the Expo Go app on the simulator and scan the QR code that appears in the terminal or enter the following URL:

```
exp://localhost:8081
```
