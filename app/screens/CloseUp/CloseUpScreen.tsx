import { ScrollView, View, Image, ActivityIndicator, Pressable, TouchableOpacity } from "react-native"
import { Text } from "@/components/ui/text";
import CloseUpHeader from "./components/CloseUpHeader";
import { getCloseUpConfig, getCloseUpImageUrl, getUserCloseUpStats, newUserCloseUpRound, updateUserZoomLevel } from "@/services/closeUpService";

import { useEffect, useRef, useState } from "react";
import { ZoomOut } from "lucide-react-native";
import { handleRegionChangeComplete, UNSW_REGION } from "@/utils/mapUtils";
import MapView, { Region, Marker, LatLng } from "react-native-maps";

const CloseUpScreen = () => {
  const [imageUrl, setImageUrl] = useState<string>("");
  const [imageLoading, setImageLoading] = useState(true);
  const [zoomLevel, setZoomLevel] = useState<number | undefined>(undefined)
  const [currLocation, setCurrLocation] = useState<string | undefined>(undefined);
  const [timeLeft, setTimeLeft] = useState<string>("--h --m --s");
  const [config, setConfig] = useState<{ roundEnd: Date, roundId: string } | undefined>(undefined);
  const [penalty, setPenalty] = useState(25);
  const [guessLocation, setGuessLocation] = useState<LatLng | null>(null);
  const animationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isAnimatingRef = useRef<boolean>(false);
  const mapRef = useRef<MapView | null>(null);

  useEffect(() => {
    getCloseUpConfig().then(configData => {
      setConfig(configData);
      getUserCloseUpStats().then(async stats => {
        console.log('in here')
        console.log(stats)

        if (!stats || stats.lastRoundId !== configData.roundId) {
          console.log('resetRoundData')
          stats = await newUserCloseUpRound(stats?.currLocation ?? undefined, configData.roundId);
        }

        setZoomLevel(stats.zoomLevel);
        setCurrLocation(stats.currLocation);
        getCloseUpImageUrl(stats.currLocation, stats.zoomLevel).then(url => {
          setImageUrl(url);
          setImageLoading(true);
        });
      })
    })
  }, []);

  // Timer effect
  useEffect(() => {
    if (!config) return;

    const calculateTimeLeft = () => {
      const now = new Date();
      const roundEndTime = config.roundEnd;
      const timeDiff = roundEndTime.getTime() - now.getTime();

      if (timeDiff <= 0) {
        setTimeLeft("00h 00m 00s");
        return;
      }

      const hours = Math.floor(timeDiff / (1000 * 60 * 60));
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    };

    // Calculate initial time
    calculateTimeLeft();

    // Update every second
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [config]);

  const handleZoomOut = async () => {
    if (!zoomLevel || !currLocation || zoomLevel >= 3) {
      return;
    }

    try {
      setImageLoading(true);
      const newZoomLevel = Math.min(zoomLevel + 1, 3);
      await updateUserZoomLevel(newZoomLevel);
      setZoomLevel(newZoomLevel);
      const newImageUrl = await getCloseUpImageUrl(currLocation, newZoomLevel);
      setImageUrl(newImageUrl);
    } catch (error) {
      setImageLoading(false);
    }
  };

  const handleMapPress = (event: any) => {
    const { coordinate } = event.nativeEvent;
    setGuessLocation(coordinate);
  };

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-green-800 pt-12 px-5"
    >
      <CloseUpHeader />

      <View className="mx-4 mb-6">
        <Text className="text-center text-white text-2xl font-light">
          {timeLeft}
        </Text>
        <View className="w-16 h-0.5 bg-white/30 mx-auto mt-2"></View>
      </View>

      <View className="items-center px-4">
        <View className="bg-gray-800 rounded-3xl shadow-lg w-full mb-6">
          <View className="bg-gray-800 rounded-2xl overflow-hidden relative">
            {imageUrl ? (
              <>
                <Image
                  source={{ uri: imageUrl }}
                  className="w-full h-80 bg-gray-800"
                  resizeMode="cover"
                  onLoad={() => setImageLoading(false)}
                />
                {imageLoading && (
                  <View className="absolute inset-0 w-full h-80 justify-center items-center">
                    <ActivityIndicator size="large" />
                  </View>
                )}
              </>
            ) : (
              <View className="w-full h-80 justify-center items-center">
                <ActivityIndicator size="large" />
              </View>
            )}
          </View>
          <View className="mt-4 px-4 pb-4">
            <Text className="text-center text-gray-100 mb-2">
              Unsure? <Text className="font-semibold text-green-500">Zoom out</Text> to reveal a larger scene.
            </Text>
            <Text className="text-center text-lg text-gray-200 mb-4">
              Level: <Text className="font-bold text-lg text-green-500">{zoomLevel ?? "--"}</Text>
            </Text>
            <TouchableOpacity
              onPress={handleZoomOut}
              className="flex-row items-center justify-center bg-green-700 rounded-full py-2 px-4"
              style={{ opacity: (imageLoading || zoomLevel === 3) ? 0.6 : 1 }}
              disabled={imageLoading || zoomLevel === 3}
            >
              <View className="mr-2">
                <ZoomOut color="#fff" size={20} />
              </View>
              <Text className="text-white font-semibold mr-2">Zoom Out</Text>
              <Text className="text-red-200 font-medium">-{penalty} points</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View className="bg-gray-800 rounded-3xl shadow-lg w-full h-400 overflow-hidden mb-6">
          <MapView
          ref={mapRef}
          style={{ width: '100%', height: 400 }}
          initialRegion={UNSW_REGION}
          rotateEnabled={false}
          onPress={handleMapPress}
          onRegionChangeComplete={(region: Region) => handleRegionChangeComplete(region, isAnimatingRef, mapRef, animationTimeoutRef)}
        >
          {guessLocation && (
            <Marker
              coordinate={guessLocation}
              pinColor="blue"
              tappable={false}
            />
          )}
        </MapView>
        </View>
      </View>
    </ScrollView>
  )
}

export default CloseUpScreen;