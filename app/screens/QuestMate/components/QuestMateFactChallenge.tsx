import { useState } from "react";
import { View, Text } from "react-native";
import { Button } from '@/components/ui/button';
import { Input, InputField } from "@/components/ui/input";
import { Ionicons } from "@expo/vector-icons";

export const QuestMateFactChallenge = () => {
  const [answer, setAnswer] = useState("");

  return (
  <>
    <View className="bg-white/15 rounded-3xl p-5 border border-white/20">
      <View className="flex-row items-center gap-2 mb-4">
        <Ionicons name="chatbubbles-outline" size={24} color="white" />
        <Text className="text-white text-lg font-bold">Fun Fact Question</Text>
      </View>
      <Text className="text-white opacity-90 mb-3">Ask your QuestMate:</Text>
      <Text className="text-white italic text-lg font-semibold mb-3">&quot;What’s the best food on campus?&quot;</Text>
      <Input className="bg-white/10 rounded-2xl border border-white/20">
      
        <InputField
          placeholder="Type their response here..."
          value={answer}
          onChangeText={setAnswer}
          maxLength={150}
          className="text-white text-sm font-normal pl-3 placeholder:text-white/60"
        />
      </Input>
      
      <Text className="text-white text-right text-sm opacity-60">{answer.length}/150 characters</Text>
      <Button className="flex-row items-center justify-center w-full bg-white text-purple-600 font-bold h-14 text-lg rounded-2xl shadow-lg disabled:bg-gray-400 disabled:text-gray-600">
        <Text className="text-purple-600 font-bold">Submit Answer</Text>
      </Button>
    </View>
  </>
  )
}


          