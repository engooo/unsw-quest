import { ScrollView, View, Image, ActivityIndicator } from "react-native"
import CloseUpHeader from "./components/CloseUpHeader";
import { getCloseUpImageUrl, getUserCloseUpStats } from "@/services/closeUpService";

import { useEffect, useState } from "react";

const CloseUpScreen = () => {
  const [imageUrl, setImageUrl] = useState<string>("");
  const [imageLoading, setImageLoading] = useState(true);
  const [zoomLevel, setZoomLevel] = useState<number | undefined>(undefined)
  const [currLocation, setCurrLocation] = useState<string | undefined>(undefined);

  useEffect(() => {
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

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-green-800 pt-12 px-5"
    >
      <CloseUpHeader />
      <View className="items-center px-4">
        <View className="bg-white rounded-3xl shadow-lg w-full max-w-sm">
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