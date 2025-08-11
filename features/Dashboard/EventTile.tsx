import React from 'react';
import { Pressable } from 'react-native';
import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { useThemeScheme } from '@/hooks/useThemeScheme';
import { Event } from '@/types/Event';

interface EventTileProps {
  event: Event;
  onPress: () => void;
}

const formatEventDateTime = (date: Date): string => {
  return date.toLocaleDateString('en-AU', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    hour: 'numeric',
    minute: '2-digit',
  });
};

const EventTile: React.FC<EventTileProps> = ({ event, onPress }) => {
  const { colors } = useThemeScheme();

  return (
    <Pressable onPress={onPress}>
      <Box className="rounded-xl px-4 py-3 mb-2" style={{ backgroundColor: colors.secondary }}>
        <VStack className="gap-1">
          <Text className="text-base font-semibold" style={{ color: colors.text }}>
            {event.title}
          </Text>
          <Text className="text-sm" style={{ color: colors.textSecondary }}>
            {formatEventDateTime(event.date)}
          </Text>
        </VStack>
      </Box>
    </Pressable>
  );
};

export default EventTile;
