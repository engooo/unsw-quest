import { useState } from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Button } from '@/components/ui/button';

export const QuestMatePhotoChallenge = () => {
  const [photoTaken, setPhotoTaken] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);

  const takePhoto = async () => {
    // TODO: Implement photo taking logic

  };
  
  return (
    <>
      <View className="bg-white/15 rounded-3xl p-5 border border-white/20">
        <View className="flex-row items-center gap-2 mb-4">
          <Ionicons name="camera-outline" size={24} color="white" />
          <Text className="text-white text-lg font-bold">Photo Challenge</Text>
        </View>
        {photoTaken ? (
          <View className="gap-4">
            <View className="bg-purple-500 rounded-2xl border-2 border-white/30 p-5 items-center">
              {photo && (
                <Image
                  source={{ uri: photo }}
                  className="w-full aspect-[4/3] rounded-2xl mb-4"
                  resizeMode="cover"
                />
              )}
            </View>
            <View className="bg-green-500/20 rounded-2xl p-4 border border-green-400/30">
              <Text className="text-white text-center text-lg font-semibold">Perfect partnership shot!</Text>
              <Text className="text-white text-center text-sm mt-1">🦁 Clancy approves of this teamwork!</Text>
            </View>
          </View>
        ) : (
          <View className="gap-4">
            <TouchableOpacity className="h-52 bg-white/10 rounded-2xl border-2 border-dashed border-white/40 items-center justify-center" onPress={takePhoto}>
               <Ionicons name="camera-outline" size={40} color="white" />
                <Text className="text-white mt-3">Take a photo together with</Text>
                <Text className="text-yellow-300 font-bold">Clancy the Lion!</Text>
            </TouchableOpacity>
            <Button 
              onPress={takePhoto}
              className="flex-row items-center justify-center w-full bg-white text-purple-600 font-bold h-14 text-lg rounded-2xl shadow-lg"
            >
              <Ionicons name="camera-outline" size={20} color="#9333EA" className="mr-3" />
              <Text className="text-purple-600 font-bold">Take Photo</Text>
            </Button>
          </View>
        )}
      </View>
    </>  
)};
