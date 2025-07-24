import { useState } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Button } from '@/components/ui/button';

export const QuestMateSubmit = () => {
  const [photoTaken, setPhotoTaken] = useState(false);
  const [answer, setAnswer] = useState("");

  return (
  <>
    <View className="bg-white/15 rounded-3xl p-5 border border-white/20">
      <View className="flex-row justify-center gap-10 mb-6">
        <View className={`items-center ${photoTaken ? "text-green-400 scale-110" : "text-gray-400"}`}>
          <Ionicons name="checkmark-done-outline" size={28} color={photoTaken ? "#34D399" : "#9CA3AF"}/>
          <Text className={`text-lg font-bold ${photoTaken ? "text-green-400" : "text-gray-400"}`}>Photo</Text>
        </View>
        <View className={`items-center ${answer.trim() ? "text-green-400 scale-110" : "text-gray-400"}`}>
          <Ionicons name="checkmark-done-outline" size={28} color={photoTaken ? "#34D399" : "#9CA3AF"}/>
          <Text className={`text-lg font-bold ${photoTaken ? "text-green-400" : "text-gray-400"}`}>Answer</Text>
        </View>
      </View>
      <Button className="flex-row items-center justify-center w-full bg-white text-purple-600 font-bold h-14 text-lg rounded-2xl shadow-lg disabled:bg-gray-400 disabled:text-gray-600">
        <Ionicons name="trophy-outline" size={24} color="#9333EA" className="mr-2" />
        <Text className="text-purple-600 font-bold">Complete Challenge</Text>
      </Button>
    </View>
</>)
}
