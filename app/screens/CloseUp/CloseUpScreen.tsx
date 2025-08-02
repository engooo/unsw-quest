import { ScrollView, View, Image, ActivityIndicator } from "react-native"
import { Text } from "@/components/ui/text";
import CloseUpHeader from "./components/CloseUpHeader";
import { getCloseUpConfig, getCloseUpImageUrl, getUserCloseUpStats } from "@/services/closeUpService";

import { useEffect, useState } from "react";

const CloseUpScreen = () => {
  const [imageUrl, setImageUrl] = useState<string>("");
  const [imageLoading, setImageLoading] = useState(true);
  const [zoomLevel, setZoomLevel] = useState<number | undefined>(undefined)
  const [currLocation, setCurrLocation] = useState<string | undefined>(undefined);
  const [timeLeft, setTimeLeft] = useState<string>("--d --h --m --s");
  const [config, setConfig] = useState<{ roundEnd: Date, roundId: string} | null>(null);

  useEffect(() => {
    getCloseUpConfig().then(configData => {
      console.log(configData)
      setConfig(configData);
    })
    getUserCloseUpStats().then(stats => {
      if (stats) {
        setZoomLevel(stats.zoomLevel)
        setCurrLocation(stats.currLocation)
        getCloseUpImageUrl(stats.currLocation, stats.zoomLevel).then(url => {
          setImageUrl(url);
          setImageLoading(true);
        });
      }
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
        setTimeLeft("00d 00h 00m 00s");
        return;
      }

      const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

      setTimeLeft(`${days}d ${hours}h ${minutes}m ${seconds}s`);
    };

    // Calculate initial time
    calculateTimeLeft();

    // Update every second
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [config]);

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-green-800 pt-12 px-5"
    >
      <CloseUpHeader />

      <View className="items-center px-4">
        <View className="bg-gray-800 mx-4 mb-4 py-3 px-4 rounded-lg shadow-lg w-full">
          <Text className="text-center text-gray-700 font-medium text-lg text-white">
            Remaining Time: {timeLeft}
          </Text>
        </View>

        <View className="bg-white rounded-3xl shadow-lg w-full">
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
        </View>
      </View>
    </ScrollView>
  )
}

export default CloseUpScreen;