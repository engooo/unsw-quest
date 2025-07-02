# UNSW Quest

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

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
