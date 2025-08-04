import { handleRegionChangeComplete, UNSW_REGION } from "@/utils/mapUtils";
import { ScrollView, Text, View, Image, ActivityIndicator } from "react-native";
import MapView, { Marker, Polyline, Region } from "react-native-maps";
import { useEffect, useRef, useState } from "react";
import { getCloseUpImageUrl } from "@/services/closeUpService";

const CloseUpCompletedScreen = ({
  results,
  config,
  zoomLevel,
  currLocation,
}: {
  results: {
    guessLocation: { latitude: number; longitude: number };
    actualLocation: { latitude: number; longitude: number };
    distance: number;
    pointsEarned: number;
  };
  config: { maxPoints: number, penalty: number };
  zoomLevel: number | undefined;
  currLocation: string | undefined;
}) => {
  const [fullImageUrl, setFullImageUrl] = useState<string>("");
  const [imageLoading, setImageLoading] = useState(true);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isAnimatingRef = useRef<boolean>(false);
  const mapRef = useRef<MapView | null>(null);

  useEffect(() => {
    if (currLocation) {
      getCloseUpImageUrl(currLocation, 3).then(url => {
        setFullImageUrl(url);
      }).catch(() => {
        setImageLoading(false);
      });
    }
  }, [currLocation]);

  const formatDistance = (distance: number) => {
    if (distance < 1000) {
      return `${Math.round(distance)}m`;
    }
    return `${(distance / 1000).toFixed(1)}km`;
  };

  const calculateDistanceModifier = (distance: number) => {
    const maxDistance = 1000; // Same as in calculateGuessPoints service
    const multiplier = Math.max(0, 1 - distance / maxDistance);
    return multiplier;
  };

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
      className="flex-1"
    >
      <View className="items-center px-4">
        <View className="bg-gray-800 rounded-3xl shadow-lg w-full mb-6 overflow-hidden">
          <View className="px-6 py-4 border-b border-gray-700">
            <Text className="text-center text-white text-xl font-semibold">
              🎉 Round Complete!
            </Text>
            <Text className="text-center text-gray-300 text-sm">
              Here's the full location
            </Text>
          </View>
          <View className="h-64">
            {fullImageUrl ? (
              <>
                <Image
                  source={{ uri: fullImageUrl }}
                  className="w-full h-full"
                  resizeMode="cover"
                  onLoad={() => setImageLoading(false)}
                />
                {imageLoading && (
                  <View className="absolute inset-0 justify-center items-center">
                    <ActivityIndicator size="large" color="#ffffff" />
                  </View>
                )}
              </>
            ) : (
              <View className="w-full h-full justify-center items-center">
                <ActivityIndicator size="large" color="#ffffff" />
              </View>
            )}
          </View>
        </View>

        <View className="bg-gray-800 rounded-3xl shadow-lg w-full mb-6 p-6">
          <Text className="text-center text-white text-lg font-semibold mb-2">
            Points Earned
          </Text>
          <Text className="text-center text-green-400 text-4xl font-bold">
            {results.pointsEarned}
          </Text>
          <Text className="text-center text-gray-300 text-sm mt-1">
            Great job!
          </Text>
        </View>

        <View className="bg-gray-800 rounded-3xl shadow-lg w-full mb-6">
          <View className="px-6 py-4 border-b border-gray-700">
            <Text className="text-center text-white text-xl font-semibold mb-2">
              Your Guess vs Actual Location
            </Text>
            <Text className="text-center text-gray-300 text-sm">
              Distance: {formatDistance(results.distance)}
            </Text>
          </View>

          <View className="h-400 overflow-hidden rounded-b-3xl">
            <MapView
              ref={mapRef}
              style={{ width: '100%', height: 400 }}
              initialRegion={UNSW_REGION}
              rotateEnabled={false}
              scrollEnabled={true}
              zoomEnabled={true}
              pitchEnabled={false}
              onRegionChangeComplete={(region: Region) => handleRegionChangeComplete(region, isAnimatingRef, mapRef, animationTimeoutRef)}
            >
              <Marker
                coordinate={results.guessLocation}
                title="Your Guess"
                pinColor="blue"
              />
              <Marker
                coordinate={results.actualLocation}
                title="Actual Location"
                pinColor="red"
              />
              <Polyline
                coordinates={[results.guessLocation, results.actualLocation]}
                strokeColor="black"
                strokeWidth={1}
                lineDashPattern={[2, 5]}
              />
            </MapView>
          </View>
        </View>

        <View className="bg-gray-800 rounded-3xl shadow-lg w-full mb-6 p-6">
          <Text className="text-center text-white text-lg font-semibold mb-4">
            Points Breakdown
          </Text>
          <View className="space-y-3">
            <View className="flex-row justify-between">
              <Text className="text-gray-300">Base Points:</Text>
              <Text className="text-white font-semibold">{config.maxPoints}</Text>
            </View>
            {zoomLevel && zoomLevel > 1 && (
              <View className="flex-row justify-between">
                <Text className="text-gray-300">Zoom Penalty ({zoomLevel - 1}x):</Text>
                <Text className="text-red-400 font-semibold">-{(zoomLevel - 1) * config.penalty}</Text>
              </View>
            )}
            <View className="flex-row justify-between">
              <Text className="text-gray-300">Distance Modifier:</Text>
              <Text className="text-white font-semibold">{(calculateDistanceModifier(results.distance) * 100).toFixed(0)}%</Text>
            </View>
            <View className="border-t border-gray-600 pt-3">
              <View className="flex-row justify-between">
                <Text className="text-white text-lg font-bold">Final Score:</Text>
                <Text className="text-green-400 text-lg font-bold">{results.pointsEarned} points</Text>
              </View>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default CloseUpCompletedScreen;