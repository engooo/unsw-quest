# UNSW Quest

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

### To use the IOS emulator (macOS only)
Install the latest version of Xcode from the App Store, then install the iOS simulator by going to Xcode > Settings > Platforms and downloading the latest iOS simulator.

Launch the iOS simulator:
```
open -a Simulator
```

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
