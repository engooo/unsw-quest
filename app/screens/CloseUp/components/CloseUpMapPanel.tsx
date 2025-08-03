import { useRef } from "react";
import { View, TouchableOpacity, ActivityIndicator } from "react-native";
import { Text } from "@/components/ui/text";
import MapView, { Region, Marker, LatLng } from "react-native-maps";
import { handleRegionChangeComplete, UNSW_REGION } from "@/utils/mapUtils";

interface CloseUpMapPanelProps {
  guessLocation: LatLng | null;
  setGuessLocation: (location: LatLng | null) => void;
  zoomLevel: number | undefined;
  config: { roundEnd: Date, roundId: string, maxPoints: number, penalty: number } | undefined;
  isSubmitting: boolean;
  onSubmitGuess: () => void;
}

const CloseUpMapPanel = ({
  guessLocation,
  setGuessLocation,
  zoomLevel,
  config,
  isSubmitting,
  onSubmitGuess
}: CloseUpMapPanelProps) => {
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isAnimatingRef = useRef<boolean>(false);
  const mapRef = useRef<MapView | null>(null);

  const handleMapPress = (event: any) => {
    const { coordinate } = event.nativeEvent;
    setGuessLocation(coordinate);
  };

  const getCurrentMaxPoints = () => {
    if (!config || !zoomLevel) return 0;
    const zoomPenalties = (zoomLevel - 1) * config.penalty;
    return Math.max(0, config.maxPoints - zoomPenalties);
  };

  return (
    <View className="bg-gray-800 rounded-3xl shadow-lg w-full mb-6">
      <View className="px-6 py-4 border-b border-gray-700">
        <Text className="text-center text-white text-xl font-semibold mb-2">
          Where is this?
        </Text>
        <Text className="text-center text-gray-300 text-sm mb-3">
          Place a pin on the map to make your guess.
          Receive points for promximity to the correct location.
        </Text>
        <View className="items-center">
          <Text className="text-gray-200 mb-1">
            Maximum points:
          </Text>
          <View className="flex-row items-center flex-wrap justify-center">
            {zoomLevel && zoomLevel > 1 && config && (
              <>
                <Text className="text-white font-bold text-lg">
                  {config?.maxPoints ?? '--'}
                </Text>
                {Array.from({ length: zoomLevel - 1 }).map((_, index) => (
                  <View key={index} className="flex-row items-center">
                    <Text className="text-red-400 font-bold text-lg mx-1">
                      - {config.penalty}
                    </Text>
                  </View>
                ))}
                <Text className="text-white font-bold text-lg mx-1">
                  =
                </Text>
              </>
            )}
            <Text className="text-green-400 font-bold text-xl ml-1">
              {getCurrentMaxPoints()}
            </Text>
          </View>
        </View>
      </View>

      <View className="h-400 overflow-hidden rounded-2xl">
        <MapView
          ref={mapRef}
          style={{ width: '100%', height: 400 }}
          initialRegion={UNSW_REGION}
          rotateEnabled={false}
          onPress={handleMapPress}
          onRegionChangeComplete={(region: Region) => handleRegionChangeComplete(region, isAnimatingRef, mapRef, animationTimeoutRef)}
        >
          <Marker
            // hacky way to fix bug where first pin doesnt render
            coordinate={guessLocation ?? {latitude: 0, longitude: 0}}
            pinColor="blue"
            tappable={false}
          />
        </MapView>
      </View>

      <View className="px-6 py-4">
        <TouchableOpacity
          onPress={onSubmitGuess}
          className="bg-green-600 rounded-full py-3 px-6"
          style={{ opacity: (!guessLocation || isSubmitting) ? 0.6 : 1 }}
          disabled={!guessLocation || isSubmitting}
        >
          {isSubmitting ? (
            <View className="flex-row items-center justify-center">
              <ActivityIndicator size="small" color="#fff" />
              <Text className="text-white font-semibold text-center text-lg ml-2">
                Submitting...
              </Text>
            </View>
          ) : (
            <Text className="text-white font-semibold text-center text-lg">
              Submit Guess
            </Text>
          )}
        </TouchableOpacity>
        {!guessLocation && !isSubmitting && (
          <Text className="text-gray-400 text-center text-sm mt-2">
            Place a pin to enable submission
          </Text>
        )}
      </View>
    </View>
  );
};

export default CloseUpMapPanel;
