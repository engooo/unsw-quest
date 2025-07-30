import React, { useState, useEffect } from "react";
import { ScrollView } from "react-native";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Event } from "@/types/Event";
import { getUpcomingEvents } from "@/services/eventService";
import EventCard from "@/app/components/EventCard";
import EventDetailsModal from "@/app/components/EventDetailsModal";

const EventsTab = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleEventPress = (event: Event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  useEffect(() => {
    const loadEvents = () => {
      try {
        const upcomingEvents = getUpcomingEvents();
        setEvents(upcomingEvents);
      } catch (error) {
        console.error("Error loading events:", error);
      } finally {
        setLoading(false);
      }
    };

    loadEvents();
  }, []);

  if (loading) {
    return (
      <Box className="flex-1 bg-gray-50 justify-center items-center">
        <Text className="text-lg text-gray-600">Loading events...</Text>
      </Box>
    );
  }

  return (
    <Box className="flex-1" style={{ backgroundColor: '#FFFAE3' }}>
      <VStack className="flex-1">
        <Box className="bg-white px-4 py-6 border-b border-gray-200">
          <Text className="text-2xl font-bold text-gray-900">Events</Text>
        </Box>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
          <Box className="px-4 py-4">
            {events.length > 0 ? (
              <VStack className="gap-0">
                {events.map((event, index) => (
                  <EventCard 
                    key={index} 
                    event={event} 
                    onPress={() => handleEventPress(event)}
                  />
                ))}
              </VStack>
            ) : (
              <Box className="flex-1 justify-center items-center py-20">
                <Text className="text-lg text-gray-500 text-center">
                  No upcoming events
                </Text>
              </Box>
            )}
          </Box>
        </ScrollView>
      </VStack>

      <EventDetailsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        event={selectedEvent}
      />
    </Box>
  );
};

export default EventsTab;
