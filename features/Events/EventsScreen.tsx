import FilterButton from '@/components/Filter/TagFilter/TagFilterButton';
import FilterStatusBar from '@/components/Filter/TagFilter/TagFilterStatusBar';
import { PageLayout } from '@/components/PageLayout';
import Tabs from '@/components/Tabs';
import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { AddIcon, Icon } from '@/components/library/ui/icon';
import { Pressable } from '@/components/library/ui/pressable';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { AllEventTagType } from '@/config/eventTags';
import CreateEventModal from '@/features/Events/CreateEventModal';
import EventCard from '@/features/Events/EventCard';
import EventDetailsModal from '@/features/Events/EventDetailsModal';
import EventTagFilter from '@/features/Events/EventTagFilter';
import { useAlerts } from '@/hooks/useAlerts';
import { getCategorisedEvents } from '@/services/eventService';
import { getCurrentUserCollege } from '@/services/userService';
import { Event } from '@/types/Event';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import { ScrollView } from 'react-native';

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

  // Filter state
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [selectedFilterTags, setSelectedFilterTags] = useState<AllEventTagType[]>([]);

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

  // Apply tag filtering
  const filterEventsByTags = (events: Event[]) => {
    if (selectedFilterTags.length === 0) return events;
    return events.filter((event) =>
      event.tags?.some((tag) => selectedFilterTags.includes(tag as AllEventTagType)),
    );
  };

  const filteredCategorizedEvents = {
    upcoming: filterEventsByTags(categorizedEvents.upcoming),
    new: filterEventsByTags(categorizedEvents.new),
    completed: filterEventsByTags(categorizedEvents.completed),
  };
  if (loading) {
    return (
      <PageLayout>
        <Box className="flex-1 justify-center items-center">
          <Text className="text-lg text-gray-600">Loading events...</Text>
        </Box>
      </PageLayout>
    );
  }

  return (
    <PageLayout
      title="Events"
      headerRight={
        <HStack className="items-center gap-3">
          <FilterButton
            onPress={() => setShowFilterModal(true)}
            filterCount={selectedFilterTags.length}
          />
          <Pressable onPress={handleCreateEvent}>
            <Icon as={AddIcon} size="xl" />
          </Pressable>
        </HStack>
      }
      showScrollView={false}
      contentClassName="flex-1 p-4"
    >
      <Box className="py-4 flex-1">
        <FilterStatusBar
          filterCount={selectedFilterTags.length}
          onClearFilters={() => setSelectedFilterTags([])}
        />
        <Tabs
          showCounts={true}
          onTabChange={handleTabChange}
          tabs={[
            {
              title: 'Upcoming',
              count: filteredCategorizedEvents.upcoming.length,
              content: (
                <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
                  <VStack className="gap-0">
                    {filteredCategorizedEvents.upcoming.length > 0 ? (
                      filteredCategorizedEvents.upcoming.map((event) => (
                        <EventCard
                          key={event.id || event.title}
                          event={event}
                          onPress={() => handleEventPress(event)}
                        />
                      ))
                    ) : (
                      <Box className="flex-1 justify-center items-center py-20">
                        <Text className="text-lg text-gray-500 text-center">
                          {selectedFilterTags.length > 0
                            ? 'No events match the selected filters'
                            : 'No upcoming events'}
                        </Text>
                      </Box>
                    )}
                  </VStack>
                </ScrollView>
              ),
            },
            {
              title: 'New',
              count: filteredCategorizedEvents.new.length,
              content: (
                <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
                  <VStack className="gap-0">
                    {filteredCategorizedEvents.new.length > 0 ? (
                      filteredCategorizedEvents.new.map((event) => (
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
                          {selectedFilterTags.length > 0
                            ? 'No events match the selected filters'
                            : 'No new events'}
                        </Text>
                      </Box>
                    )}
                  </VStack>
                </ScrollView>
              ),
            },
            {
              title: 'Completed',
              count: filteredCategorizedEvents.completed.length,
              content: (
                <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
                  <VStack className="gap-0">
                    {filteredCategorizedEvents.completed.length > 0 ? (
                      filteredCategorizedEvents.completed.map((event) => (
                        <EventCard
                          key={event.id || event.title}
                          event={event}
                          onPress={() => handleEventPress(event)}
                        />
                      ))
                    ) : (
                      <Box className="flex-1 justify-center items-center py-20">
                        <Text className="text-lg text-gray-500 text-center">
                          {selectedFilterTags.length > 0
                            ? 'No events match the selected filters'
                            : 'No completed events'}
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

      <EventDetailsModal isOpen={isModalOpen} onClose={handleCloseModal} event={selectedEvent} />

      <CreateEventModal
        isOpen={isCreateModalOpen}
        onClose={handleCloseCreateModal}
        onEventCreated={handleEventCreated}
        userCollege={userCollege}
      />

      <EventTagFilter
        selectedTags={selectedFilterTags}
        onTagsChange={setSelectedFilterTags}
        isOpen={showFilterModal}
        onClose={() => setShowFilterModal(false)}
      />
    </PageLayout>
  );
};

export default EventsScreen;
