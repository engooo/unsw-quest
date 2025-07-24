import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Button } from '@/components/ui/button';
import { getUserId } from "@/services/userService";
import { hasAnsweredToday, hasPhotoTakenToday, markChallengeComplete } from "@/services/questMateService";
import { useState, useEffect } from "react";
import { useRouter } from 'expo-router'
type QuestMateSubmitProps = {
  hasPhotoTaken: boolean;
  hasAnswer: boolean;
  onSubmitChallenge: () => void
};

const QuestMateSubmit = ({
  hasPhotoTaken,
  hasAnswer,
  onSubmitChallenge
}: QuestMateSubmitProps) => {
  const [isAnswer, setIsAnswer] = useState<boolean>(false);
  const [isPhotoTaken, setIsPhotoTaken] = useState<boolean>(false);

  const router = useRouter();
  useEffect(() => {
    const fetchData = async () => {
      const userId = await getUserId();
      if (!userId) {
        console.error("User ID not found");
        return;
      }

      // Check if the user has answered today
      try {
        const hasAnswered = await hasAnsweredToday(userId);
        if (hasAnswered) {
          setIsAnswer(true);
        } else {
          setIsAnswer(hasAnswer);
        }
      } catch (error) {
        console.error("Error checking if answered today:", error);
      }

      try {
        const photoTakenToday = await hasPhotoTakenToday(userId);
        if (photoTakenToday) {
          setIsPhotoTaken(true);
        } else {
          setIsPhotoTaken(hasPhotoTaken);
        }
      } catch (error) {
        console.error("Error checking if photo taken today:", error);
      }

    };
    fetchData();
  }, [hasPhotoTaken, hasAnswer]);
  
  return (
  <>
    <View className="bg-white/15 rounded-3xl p-5 border border-white/20">
      <View className="flex-row justify-center gap-10 mb-6">
        <View className="items-center">
          <Ionicons name="checkmark-done-outline" size={28} color={isPhotoTaken ? "#34D399" : "#9CA3AF"}/>
          <Text className={`text-lg font-bold ${isPhotoTaken ? "text-green-400" : "text-gray-400"}`}>Photo</Text>
        </View>
        <View className="items-center">
          <Ionicons name="checkmark-done-outline" size={28} color={isAnswer ? "#34D399" : "#9CA3AF"}/>
          <Text className={`text-lg font-bold ${isAnswer ? "text-green-400" : "text-gray-400"}`}>Answer</Text>
        </View>
      </View>
      <Button 
        // onPress={async () => {
        //   const userId = await getUserId();
        //   await markChallengeComplete(userId)
        //   router.back();
        // }}
        onPress={onSubmitChallenge}
        isDisabled={isPhotoTaken && isAnswer ? false : true}
        className="flex-row items-center justify-center w-full bg-white text-purple-600 font-bold h-14 text-lg rounded-2xl shadow-lg disabled:bg-gray-400 disabled:text-gray-600">
        <Ionicons name="trophy-outline" size={24} color="#9333EA" className="mr-2" />
        <Text className="text-purple-600 font-bold">Complete Challenge</Text>
      </Button>
    </View>
</>)
}

export default QuestMateSubmit;