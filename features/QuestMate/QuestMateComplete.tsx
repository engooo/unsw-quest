import React from 'react';
import { Box } from '@/components/library/ui/box';
import { Heading } from '@/components/library/ui/heading';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { Button, ButtonText } from '@/components/library/ui/button';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const QuestMateComplete = () => {
  const router = useRouter();

  return (
    <Box className="flex-1 justify-center items-center px-6 bg-purple-700">
      <VStack space="xl" className="items-center">
        <Ionicons
          name="checkmark-circle-outline"
          size={80}
          color="#c4f1f9"
          style={{ marginBottom: 12 }}
        />

        <Heading size="2xl" className="text-center text-white font-bold">
          Challenge Completed!
        </Heading>

        <Text size="lg" className="text-center text-purple-100">
          You have earned yourself 100 Quest Points for smashing this challenge! 🎉
        </Text>

        <Text size="md" className="text-center text-purple-200 px-4">
          Come back next week to meet your next mate and take on a new mission.
        </Text>

        <Button
          onPress={() => router.back()}
          className="mt-8 h-14 px-6 bg-white rounded-2xl justify-center items-center"
        >
          <ButtonText className="text-purple-700 text-base font-semibold ">Return Home</ButtonText>
        </Button>
      </VStack>
    </Box>
  );
};

export default QuestMateComplete;
