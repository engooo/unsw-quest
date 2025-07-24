import CreateEventModal from "@/app/components/CreateEventModal";
import EventCard from "@/app/components/EventCard";
import EventDetailsModal from "@/app/components/EventDetailsModal";
import Tabs from "@/app/components/Tabs";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { HStack } from "@/components/ui/hstack";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { getCategorizedEvents } from "@/services/eventService";
import { getCurrentUserCollege } from "@/services/userService";
import { Event } from "@/types/Event";
import { useFocusEffect } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { PlusIcon } from "lucide-react-native";
import React, { useCallback, useState } from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const EventsTab = () => {
  const [categorizedEvents, setCategorizedEvents] = useState({
    upcoming: [] as Event[],
    new: [] as Event[],
    completed: [] as Event[]
  });
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [userCollege, setUserCollege] = useState<string>("");

  const handleEventPress = (event: Event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  const handleCreateEvent = () => {
    setIsCreateModalOpen(true);
  };

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false);
  };

  const loadEvents = useCallback(async () => {
    try {
      const events = await getCategorizedEvents();
      setCategorizedEvents(events);
    } catch (error) {
      console.error("Error loading events:", error);
    }
  }, []);

  const handleEventCreated = async () => {
    console.log("Event created, refreshing events list...");
    await loadEvents();
  };

  const handleEventAttended = async () => {
    console.log("Event attended, refreshing events list...");
    await loadEvents();
  };

  const handleTabChange = async (tabTitle: string) => {
    console.log(`Tab changed to: ${tabTitle}, refreshing events...`);
    await loadEvents();
  };

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        try {
          setLoading(true);
          const [events, college] = await Promise.all([
            getCategorizedEvents(),
            getCurrentUserCollege()
          ]);
          setCategorizedEvents(events);
          setUserCollege(college);
        } catch (error) {
          console.error("Error loading data:", error);
        } finally {
          setLoading(false);
        }
      };

      loadData();
    }, [])
  );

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
              <HStack className="justify-between items-center">
                <Text className="text-2xl font-bold text-gray-900">Events</Text>
                <Button 
                  onPress={handleCreateEvent}
                  className="bg-black"
                  size="sm"
                >
                  <HStack className="items-center gap-2">
                    <Icon as={PlusIcon} className="w-4 h-4 text-white" />
                    <ButtonText className="text-white">Create Event</ButtonText>
                  </HStack>
                </Button>
              </HStack>
            </Box>

            <Box className="px-4 py-4">
              <Tabs 
                showCounts={true}
                onTabChange={handleTabChange}
                tabs={[
                  {
                    title: "Upcoming",
                    count: categorizedEvents.upcoming.length,
                    content: (
                      <VStack className="gap-0">
                        {categorizedEvents.upcoming.length > 0 ? (
                          categorizedEvents.upcoming.map((event) => (
                            <EventCard 
                              key={event.id || event.title} 
                              event={event} 
                              onPress={() => handleEventPress(event)}
                            />
                          ))
                        ) : (
                          <Box className="flex-1 justify-center items-center py-20">
                            <Text className="text-lg text-gray-500 text-center">
                              No upcoming events
                            </Text>
                          </Box>
                        )}
                      </VStack>
                    )
                  },
                  {
                    title: "New",
                    count: categorizedEvents.new.length,
                    content: (
                      <VStack className="gap-0">
                        {categorizedEvents.new.length > 0 ? (
                          categorizedEvents.new.map((event) => (
                            <EventCard 
                              key={event.id || event.title} 
                              event={event} 
                              onPress={() => handleEventPress(event)}
                              showAttendButton={true}
                              onAttend={handleEventAttended}
                            />
                          ))
                        ) : (
                          <Box className="flex-1 justify-center items-center py-20">
                            <Text className="text-lg text-gray-500 text-center">
                              No new events
                            </Text>
                          </Box>
                        )}
                      </VStack>
                    )
                  },
                  {
                    title: "Completed",
                    count: categorizedEvents.completed.length,
                    content: (
                      <VStack className="gap-0">
                        {categorizedEvents.completed.length > 0 ? (
                          categorizedEvents.completed.map((event) => (
                            <EventCard 
                              key={event.id || event.title} 
                              event={event} 
                              onPress={() => handleEventPress(event)}
                            />
                          ))
                        ) : (
                          <Box className="flex-1 justify-center items-center py-20">
                            <Text className="text-lg text-gray-500 text-center">
                              No completed events
                            </Text>
                          </Box>
                        )}
                      </VStack>
                    )
                  }
                ]}
                defaultTab="Upcoming"
              />
            </Box>

            <EventDetailsModal
              isOpen={isModalOpen}
              onClose={handleCloseModal}
              event={selectedEvent}
            />

            <CreateEventModal
              isOpen={isCreateModalOpen}
              onClose={handleCloseCreateModal}
              onEventCreated={handleEventCreated}
              userCollege={userCollege}
            />
          </VStack>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default EventsTab;
