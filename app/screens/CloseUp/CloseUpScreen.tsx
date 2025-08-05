import { ScrollView, View } from 'react-native';
import CloseUpHeader from './components/CloseUpHeader';
import {
  calculateGuessPoints,
  getCloseUpConfig,
  getCloseUpRoundData,
  getUserCloseUpStats,
  getCurrLocationCoords,
  newUserCloseUpRound,
  saveUserCloseUpResults,
} from '@/services/closeUpService';
import { useState, useEffect, useRef } from 'react';
import { LatLng } from 'react-native-maps';
import CloseUpTimer from './components/CloseUpTimer';
import CloseUpImage from './components/CloseUpImage';
import CloseUpCompletedScreen from './components/CloseUpCompletedScreen';
import CloseUpMapPanel from './components/CloseUpMapPanel';
import { distance } from '@turf/turf';
import { addCurrentUserPoints } from '@/services/userService';
import { PointActivity } from '@/constants/pointActivity';
import { useAlerts } from '@/hooks/useAlerts';

const CloseUpScreen = () => {
  const [currLocation, setCurrLocation] = useState<string | undefined>(undefined);
  const [zoomLevel, setZoomLevel] = useState<number | undefined>(undefined);
  const [config, setConfig] = useState<{ maxPoints: number; penalty: number } | undefined>(
    undefined,
  );
  const [roundEnd, setRoundEnd] = useState<Date | undefined>(undefined);
  const [roundId, setRoundId] = useState<string | undefined>(undefined);
  const [guessLocation, setGuessLocation] = useState<LatLng | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [results, setResults] = useState<{
    guessLocation: { latitude: number; longitude: number };
    actualLocation: { latitude: number; longitude: number };
    distance: number;
    pointsEarned: number;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const { showError } = useAlerts();

  useEffect(() => {
    const fetchGameData = async () => {
      const configData = await getCloseUpConfig();
      const roundData = await getCloseUpRoundData();
      setCurrLocation(roundData.currLocation);
      setRoundEnd(roundData.roundEnd);
      setRoundId(roundData.roundId);
      setConfig(configData);

      let stats = await getUserCloseUpStats();
      if (!stats || stats.lastRoundId !== roundData.roundId) {
        stats = await newUserCloseUpRound(roundData.roundId);
      }

      if (stats) {
        setZoomLevel(stats.zoomLevel);

        // Check if round is already completed
        if (stats?.isCompleted && stats?.results) {
          setIsCompleted(true);
          setResults(stats.results);
        }
      }
    };

    fetchGameData();
  }, []);

  // Scroll to top when completion state changes
  useEffect(() => {
    if (isCompleted && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: 0, animated: true });
    }
  }, [isCompleted]);

  const handleSubmitGuess = async () => {
    if (!guessLocation || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const actualCoords = await getCurrLocationCoords();
      const from = [actualCoords.latitude, actualCoords.longitude];
      const to = [guessLocation.latitude, guessLocation.longitude];
      const meters = distance(from, to) * 1000;
      const pointsEarned = await calculateGuessPoints(meters);

      const results = {
        guessLocation,
        actualLocation: actualCoords,
        distance: meters,
        pointsEarned,
      };

      // Save results and completion status to Firebase

      try {
        await saveUserCloseUpResults(results, roundId);
        await addCurrentUserPoints(results.pointsEarned, PointActivity.CampusCloseUp);
        // Update local state
        setResults(results);
        setIsCompleted(true);
      } catch (error) {
        // This will (hopefully) only catch when the user tries to submit after
        // a round has completed
        const errorMessage = error instanceof Error ? error.message : String(error);
        showError(errorMessage);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View className="flex-1 bg-green-800">
      <CloseUpHeader />
      <ScrollView
        ref={scrollViewRef}
        contentContainerStyle={{ flexGrow: 1, paddingTop: 140 }} // Space for header
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        className="flex-1 px-5"
      >
        <CloseUpTimer roundEnd={roundEnd} isCompleted={isCompleted} />
        {isCompleted && results && config ? (
          <CloseUpCompletedScreen
            results={results}
            config={config}
            zoomLevel={zoomLevel}
            currLocation={currLocation}
          />
        ) : (
          <View className="items-center px-4">
            <CloseUpImage
              zoomLevel={zoomLevel}
              setZoomLevel={setZoomLevel}
              currLocation={currLocation}
              penalty={config?.penalty}
              roundId={roundId}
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
        )}
      </ScrollView>
    </View>
  );
};

export default CloseUpScreen;
