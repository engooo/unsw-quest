import { Box } from '@/components/library/ui/box';
import { Button, ButtonText } from '@/components/library/ui/button';
import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import TagPill from '@/components/Pill/TagPill';
import { useThemeScheme } from '@/hooks/useThemeScheme';
import { addEventForCurrentUser } from '@/services/userService';
import { Event } from '@/types/Event';
import formatDateTime from '@/utils/formatDateTime';
import React, { useState } from 'react';

interface EventCardProps {
  event: Event;
  onPress: () => void;
  showAttendButton?: boolean;
  onAttend?: () => void;
}

const EventCard: React.FC<EventCardProps> = ({
  event,
  onPress,
  showAttendButton = false,
  onAttend,
}) => {
  const [isAttending, setIsAttending] = useState(false);
  const { colors } = useThemeScheme();

  const handleAttend = async () => {
    if (!event.id) return;

    try {
      setIsAttending(true);
      await addEventForCurrentUser(event.id);
      console.log(`Successfully joined event: ${event.title}`);
      onAttend?.(); // Call the callback to refresh the events list
    } catch (error) {
      console.error('Error joining event:', error);
    } finally {
      setIsAttending(false);
    }
  };
  return (
    <Box className="bg-white rounded-xl p-4 mb-4 shadow-sm border border-gray-100">
      <VStack className="gap-3">
        <VStack className="gap-2">
          <HStack className="justify-between items-start">
            <Text className="text-lg font-bold text-gray-900 flex-1">{event.title}</Text>
            <Text className="text-sm font-semibold ml-2" style={{ color: colors.accent }}>
              +{event.reward} pts
            </Text>
          </HStack>
          <Text className="text-sm text-gray-600 leading-5">{event.description}</Text>
        </VStack>

        {event.tags.length > 0 && (
          <HStack className="gap-2 flex-wrap">
            {event.tags.map((tag, index) => (
              <TagPill key={index} label={tag} />
            ))}
          </HStack>
        )}

        <VStack className="gap-1">
          <Text className="text-sm font-medium text-gray-500">{formatDateTime(event.date)}</Text>
          <Text className="text-sm text-gray-500">{event.college}</Text>
        </VStack>
        <HStack className="justify-end gap-2">
          {showAttendButton && (
            <Button
              onPress={handleAttend}
              size="sm"
              style={{ backgroundColor: colors.primary }}
              disabled={isAttending}
            >
              <ButtonText className="text-black">
                {isAttending ? 'Joining...' : 'Attend'}
              </ButtonText>
            </Button>
          )}
          <Button onPress={onPress} size="sm" className="bg-black">
            <ButtonText className="text-white">View More</ButtonText>
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

export default EventCard;
