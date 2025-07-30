import React from "react";
import { ScrollView } from "react-native";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Button, ButtonText } from "@/components/ui/button";
import { 
  Modal, 
  ModalBackdrop, 
  ModalContent, 
  ModalHeader, 
  ModalBody, 
  ModalFooter,
  ModalCloseButton 
} from "@/components/ui/modal";
import { Icon, CalendarDaysIcon, ClockIcon, GlobeIcon, CloseIcon, StarIcon } from "@/components/ui/icon";
import { Event } from "@/types/Event";

interface EventDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: Event | null;
}

const EventDetailsModal: React.FC<EventDetailsModalProps> = ({ isOpen, onClose, event }) => {
  if (!event) return null;

  const formatFullDate = (date: Date) => {
    return date.toLocaleDateString('en-AU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-AU', {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getTargetAudience = () => {
    const audienceTags = event.tags.filter(tag => 
      tag.toLowerCase().includes('student') || 
      tag.toLowerCase().includes('staff') || 
      tag.toLowerCase().includes('faculty')
    );
    
    if (audienceTags.length > 0) {
      return audienceTags.join(', ');
    }
    
    return 'All UNSW students and staff';
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <ModalBackdrop />
      <ModalContent className="max-h-[90%]">
        <ModalHeader className="pb-4">
          <VStack className="flex-1 gap-2">
            <Text className="text-xl font-bold text-gray-900 leading-tight">
              {event.title}
            </Text>
          </VStack>
          <ModalCloseButton onPress={onClose}>
            <Icon as={CloseIcon} size="md" className="text-gray-500" />
          </ModalCloseButton>
        </ModalHeader>

        <ModalBody className="py-0">
          <ScrollView showsVerticalScrollIndicator={false}>
            <VStack className="gap-6">
              <VStack className="gap-2">
                <Text className="text-lg font-semibold text-gray-900">
                  Description
                </Text>
                <Text className="text-base text-gray-700 leading-relaxed">
                  {event.description}
                </Text>
              </VStack>

              <VStack className="gap-3">
                <Text className="text-lg font-semibold text-gray-900">
                  When
                </Text>
                <VStack className="gap-2">
                  <HStack className="items-center gap-3">
                    <Icon as={CalendarDaysIcon} size="md" />
                    <Text className="text-base text-gray-700">
                      {formatFullDate(event.date)}
                    </Text>
                  </HStack>
                  <HStack className="items-center gap-3">
                    <Icon as={ClockIcon} size="md" />
                    <Text className="text-base text-gray-700">
                      {formatTime(event.date)}
                    </Text>
                  </HStack>
                </VStack>
              </VStack>

              <VStack className="gap-3">
                <Text className="text-lg font-semibold text-gray-900">
                  Location
                </Text>
                <HStack className="items-center gap-3">
                  <Icon as={GlobeIcon} size="md" />
                  <Text className="text-base text-gray-700">
                    {event.location}
                  </Text>
                </HStack>
              </VStack>

              <VStack className="gap-3">
                <Text className="text-lg font-semibold text-gray-900">
                  Target Audience
                </Text>
                <Text className="text-base text-gray-700">
                  {getTargetAudience()}
                </Text>
              </VStack>

              {event.tags.length > 0 && (
                <VStack className="gap-3">
                  <Text className="text-lg font-semibold text-gray-900">
                    Categories
                  </Text>
                  <HStack className="flex-wrap gap-2">
                    {event.tags.map((tag, index) => (
                      <Box
                        key={index}
                        className="bg-blue-100 px-3 py-2 rounded-full"
                      >
                        <Text className="text-sm text-blue-800 font-medium">
                          {tag}
                        </Text>
                      </Box>
                    ))}
                  </HStack>
                </VStack>
              )}

              {event.reward > 0 && (
                <VStack className="gap-3">
                  <Text className="text-lg font-semibold text-gray-900">
                    Rewards
                  </Text>
                  <HStack className="items-center gap-3">
                    <Icon as={StarIcon} size="md" className="text-yellow-500" />
                    <Text className="text-base text-gray-700">
                      <Text className="font-semibold text-yellow-500">
                        {event.reward} points
                      </Text>
                      {" "}for attending this event
                    </Text>
                  </HStack>
                </VStack>
              )}

              {event.members.length > 0 && (
                <VStack className="gap-3">
                  <Text className="text-lg font-semibold text-gray-900">
                    Attendees
                  </Text>
                  <Text className="text-base text-gray-700">
                    {event.members.length} {event.members.length === 1 ? 'person' : 'people'} attending
                  </Text>
                </VStack>
              )}
            </VStack>
          </ScrollView>
        </ModalBody>

        <ModalFooter className="pt-4">
          <Button variant="outline" onPress={onClose} className="flex-1">
            <ButtonText>Close</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default EventDetailsModal;
