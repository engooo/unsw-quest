import React from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonText } from "@/components/ui/button";
import { Event } from "@/types/Event";
import TagPill from "./TagPill";

interface EventCardProps {
  event: Event;
  onPress: () => void;
}

const formatDateTime = (date: Date): string => {
  return date.toLocaleDateString("en-AU", {
    weekday: "long",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit"
  });
};

const EventCard: React.FC<EventCardProps> = ({ event, onPress }) => {
  return (
    <Box className="bg-white rounded-xl p-4 mb-4 shadow-sm border border-gray-100">
      <VStack className="gap-3">
        <VStack className="gap-2">
          <HStack className="justify-between items-start">
            <Text className="text-lg font-bold text-gray-900 flex-1">
              {event.title}
            </Text>
            <Text className="text-sm font-semibold text-yellow-400 ml-2">
              +{event.reward} pts
            </Text>
          </HStack>
          <Text className="text-sm text-gray-600 leading-5">
            {event.description}
          </Text>
        </VStack>

        {event.tags.length > 0 && (
          <HStack className="gap-2 flex-wrap">
            {event.tags.map((tag, index) => (
              <TagPill key={index} label={tag} />
            ))}
          </HStack>
        )}

        <VStack className="gap-1">
          <Text className="text-sm font-medium text-gray-500">
            {formatDateTime(event.date)}
          </Text>
          <Text className="text-sm text-gray-500">
            {event.college}
          </Text>
        </VStack>

        <HStack className="justify-end">
          <Button 
            onPress={onPress}
            size="sm"
            className="bg-black"
          >
            <ButtonText className="text-white">View More</ButtonText>
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
};

export default EventCard;
