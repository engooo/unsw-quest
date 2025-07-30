import React, { useState, useEffect } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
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
      <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
        <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
          <Box className="flex-1 justify-center items-center">
            <Text className="text-lg text-gray-600">Loading events...</Text>
          </Box>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          <VStack className="flex-1">
            <Box className="bg-white px-4 py-6 border-b border-gray-200">
              <Text className="text-2xl font-bold text-gray-900">Events</Text>
            </Box>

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
      </VStack>
        </ScrollView>

      <EventDetailsModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        event={selectedEvent}
      />
      </SafeAreaView>
    </LinearGradient>
  );
};

export default EventsTab;
