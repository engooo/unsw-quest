import React from "react";
import { View, ActivityIndicator } from 'react-native'
import { Text } from "@/components/ui/text";
import { Button, ButtonText } from "@/components/ui/button";

import { useRouter } from "expo-router";


const QuestMateLoading = () => {
  const router = useRouter()

  return (
    <>
      <View className="flex-1 justify-center items-center bg-purple-700">
        <ActivityIndicator size="large" color="#ffffff" className="mb-4" />

        <Text className="text-white text-lg">No QuestMate just yet... </Text>
        <Text className="text-white text-lg">Check back soon to meet your match!</Text>
        
        <Button
          onPress={() => router.back()}
          className="mt-8 h-14 px-6 bg-white rounded-2xl justify-center items-center"
        >
          <ButtonText className="text-purple-700 text-base font-semibold ">
            Return Home
          </ButtonText>
        </Button>
      </View>    
    </>
  )
}

export default QuestMateLoading;