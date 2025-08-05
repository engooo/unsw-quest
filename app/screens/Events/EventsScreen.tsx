import Tabs from '@/app/components/Tabs';
import CreateEventModal from '@/app/screens/Events/CreateEventModal';
import EventCard from '@/app/screens/Events/EventCard';
import EventDetailsModal from '@/app/screens/Events/EventDetailsModal';
import { Box } from '@/components/ui/box';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { AddIcon, Icon } from '@/components/ui/icon';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { useAlerts } from '@/hooks/useAlerts';
import { getCategorisedEvents } from '@/services/eventService';
import { getCurrentUserCollege } from '@/services/userService';
import { Event } from '@/types/Event';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const EventsScreen = () => {
  const { showSuccess } = useAlerts();
  const [categorizedEvents, setCategorizedEvents] = useState({
    upcoming: [] as Event[],
    new: [] as Event[],
    completed: [] as Event[],
  });
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [userCollege, setUserCollege] = useState<string>('');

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
      const events = await getCategorisedEvents(showSuccess);
      setCategorizedEvents(events);
    } catch (error) {
      console.error('Error loading events:', error);
    }
  }, [showSuccess]);

  const handleEventCreated = async () => {
    await loadEvents();
  };

  const handleEventAttended = async () => {
    await loadEvents();
  };

  const handleTabChange = async (tabTitle: string) => {
    await loadEvents();
  };

  useFocusEffect(
    useCallback(() => {
      const loadData = async () => {
        try {
          setLoading(true);
          const [events, college] = await Promise.all([
            getCategorisedEvents(showSuccess),
            getCurrentUserCollege(),
          ]);
          setCategorizedEvents(events);
          setUserCollege(college);
        } catch (error) {
          console.error('Error loading data:', error);
        } finally {
          setLoading(false);
        }
      };

      loadData();
    }, [showSuccess]),
  );
  if (loading) {
    return (
      <LinearGradient colors={['#FFFFFF', '#FEF9C3']} style={{ flex: 1 }}>
        <SafeAreaView edges={['top']} style={{ flex: 1 }}>
          <Box className="flex-1 justify-center items-center">
            <Text className="text-lg text-gray-600">Loading events...</Text>
          </Box>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#FFFFFF', '#FEF9C3']} style={{ flex: 1 }}>
      <SafeAreaView style={{ flex: 1 }}>
        <VStack className="flex-1 p-4">
          <HStack className="justify-between items-center mb-4">
            <Heading>Events</Heading>
            <Pressable onPress={handleCreateEvent}>
              <Icon as={AddIcon} size="xl" />
            </Pressable>
          </HStack>

          <Box className="py-4 flex-1">
            <Tabs
              showCounts={true}
              onTabChange={handleTabChange}
              tabs={[
                {
                  title: 'Upcoming',
                  count: categorizedEvents.upcoming.length,
                  content: (
                    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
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
                    </ScrollView>
                  ),
                },
                {
                  title: 'New',
                  count: categorizedEvents.new.length,
                  content: (
                    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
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
                            <Text className="text-lg text-gray-500 text-center">No new events</Text>
                          </Box>
                        )}
                      </VStack>
                    </ScrollView>
                  ),
                },
                {
                  title: 'Completed',
                  count: categorizedEvents.completed.length,
                  content: (
                    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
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
                    </ScrollView>
                  ),
                },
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
      </SafeAreaView>
    </LinearGradient>
  );
};

export default EventsScreen;
