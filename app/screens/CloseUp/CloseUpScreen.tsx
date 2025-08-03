import { ScrollView, View } from "react-native"
import CloseUpHeader from "./components/CloseUpHeader";
import { calculateGuessPoints, getCloseUpConfig, getUserCloseUpStats, getUserCurrLocationCoords, newUserCloseUpRound, saveUserCloseUpResults } from "@/services/closeUpService";

import { useState, useEffect, act } from "react";
import { LatLng } from "react-native-maps";
import CloseUpTimer from "./components/CloseUpTimer";
import CloseUpImage from "./components/CloseUpImage";
import CloseUpCompletedScreen from "./components/CloseUpCompletedScreen";
import CloseUpMapPanel from "./components/CloseUpMapPanel";
import { distance } from "@turf/turf";
import { addCurrentUserPoints } from "@/services/userService";
import { PointActivity } from "@/constants/pointActivity";

const CloseUpScreen = () => {
  const [currLocation, setCurrLocation] = useState<string | undefined>(undefined);
  const [zoomLevel, setZoomLevel] = useState<number | undefined>(undefined)
  const [config, setConfig] = useState<{ roundEnd: Date, roundId: string, maxPoints: number, penalty: number } | undefined>(undefined);
  const [guessLocation, setGuessLocation] = useState<LatLng | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState<{
    guessLocation: { latitude: number; longitude: number };
    actualLocation: { latitude: number; longitude: number };
    distance: number;
    pointsEarned: number;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    getCloseUpConfig().then(configData => {
      setConfig(configData);
      getUserCloseUpStats().then(async stats => {
        if (!stats || stats.lastRoundId !== configData.roundId) {
          stats = await newUserCloseUpRound(stats?.currLocation ?? undefined, configData.roundId);
        }

        if (stats) {
          setZoomLevel(stats.zoomLevel);
          setCurrLocation(stats.currLocation);
          
          // Check if round is already completed
          if (stats?.isCompleted && stats?.results) {
            setIsCompleted(true);
            setResults(stats.results);
          }
        }
      })
    })
  }, []);

  const handleSubmitGuess = async () => {
    if (!guessLocation || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const actualCoords = await getUserCurrLocationCoords()
      const from = [actualCoords.latitude, actualCoords.longitude]
      const to = [guessLocation.latitude, guessLocation.longitude]
      const meters = (distance(from, to)) * 1000
      const pointsEarned = await calculateGuessPoints(meters)

      const results = {
        guessLocation,
        actualLocation: actualCoords,
        distance: meters,
        pointsEarned
      };

      // Save results and completion status to Firebase
      await saveUserCloseUpResults(results);
      
      await addCurrentUserPoints(results.pointsEarned, PointActivity.CampusCloseUp);

      // Update local state
      setResults(results);
      setIsCompleted(true);


    } catch (error) {
      alert('Failed to submit guess. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-green-800 pt-12 px-5"
    >
      <CloseUpHeader />
      <CloseUpTimer
        roundEnd={config?.roundEnd}
        isCompleted={isCompleted}
      />
      {(isCompleted && results && config) ?
        <CloseUpCompletedScreen
          results={results}
          config={config}
          zoomLevel={zoomLevel}
          currLocation={currLocation}
        />
        :

        <View className="items-center px-4">
          <CloseUpImage
            zoomLevel={zoomLevel}
            setZoomLevel={setZoomLevel}
            currLocation={currLocation}
            config={config}
          />

          <CloseUpMapPanel
            guessLocation={guessLocation}
            setGuessLocation={setGuessLocation}
            zoomLevel={zoomLevel}
            config={config}
            isSubmitting={isSubmitting}
            onSubmitGuess={handleSubmitGuess}
          />
        </View>
      }
    </ScrollView>
  )
}

export default CloseUpScreen;