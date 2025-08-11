import React from 'react';
import { Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';

interface EventTileProps {
  title: string;
  time: string;
}

const EventTile: React.FC<EventTileProps> = ({ title, time }) => {
  const router = useRouter();

  return (
    <Pressable onPress={() => router.push('/events')}>
      <Box className="bg-yellow-100 rounded-xl px-4 py-3 mb-2">
        <VStack className="gap-1">
          <Text className="text-base font-semibold text-black">{title}</Text>
          <Text className="text-sm text-gray-700">{time}</Text>
        </VStack>
      </Box>
    </Pressable>
  );
};

export default EventTile;
