import DashboardScreen from '@/features/Dashboard/DashboardScreen';
import { getUpcomingEvents } from '@/services/eventService';
import { getCurrentUserAllTasks, getCurrentUserQuestPoints } from '@/services/userService';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Timestamp } from 'firebase/firestore';
import React from 'react';

// Define navigation mock functions first so they are available inside jest.mock factory
const mockPush = jest.fn();
const mockReplace = jest.fn();
const mockBack = jest.fn();

jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    back: mockBack,
  }),
  useFocusEffect: (callback: any) => {
    if (typeof callback === 'function') {
      callback();
    }
  },
}));

jest.mock('@/services/eventService');
jest.mock('@/services/userService');

// Helper to press a node's closest ancestor (including itself) that has an onPress prop
const pressClosestPressable = (node: any) => {
  let current = node;
  while (current && !(current.props && typeof current.props.onPress === 'function')) {
    current = current.parent;
  }
  if (!current) throw new Error('Pressable ancestor with onPress not found');
  fireEvent.press(current);
};

const mockGetUpcomingEvents = getUpcomingEvents as jest.MockedFunction<typeof getUpcomingEvents>;
const mockGetCurrentUserAllTasks = getCurrentUserAllTasks as jest.MockedFunction<
  typeof getCurrentUserAllTasks
>;
const mockGetCurrentUserQuestPoints = getCurrentUserQuestPoints as jest.MockedFunction<
  typeof getCurrentUserQuestPoints
>;

describe('DashboardScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockGetUpcomingEvents.mockResolvedValue([]);
    mockGetCurrentUserAllTasks.mockResolvedValue([]);
    mockGetCurrentUserQuestPoints.mockResolvedValue(0);
  });

  describe('Rendering and Basic UI', () => {
    it('renders correctly with initial state', () => {
      const { getByText } = render(<DashboardScreen />);
      expect(getByText('UNSW Quest')).toBeTruthy();
      expect(getByText('Quick Access')).toBeTruthy();
    });

    it('displays quick access items', () => {
      const { getByText } = render(<DashboardScreen />);
      expect(getByText('Games')).toBeTruthy();
      expect(getByText('Play minigames')).toBeTruthy();
      expect(getByText('Map')).toBeTruthy();
      expect(getByText('Explore campus')).toBeTruthy();
      expect(getByText('Resources')).toBeTruthy();
      expect(getByText('Access study materials')).toBeTruthy();
      expect(getByText('Leaderboard')).toBeTruthy();
      expect(getByText('View rankings')).toBeTruthy();
    });

    it('displays "View All" links for events and tasks', () => {
      const { getAllByText } = render(<DashboardScreen />);
      const viewAllLinks = getAllByText(/View All →/);
      expect(viewAllLinks).toHaveLength(2); // One for events, one for tasks
    });
  });

  describe('Quest Points', () => {
    it('loads and displays quest points correctly', async () => {
      mockGetCurrentUserQuestPoints.mockResolvedValue(1250);
      const { getByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('1250')).toBeTruthy();
      });
    });

    it('verifies StatCard shows correct quest points value', async () => {
      mockGetCurrentUserQuestPoints.mockResolvedValue(750);
      const { getByText, rerender } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('750')).toBeTruthy();
      });
      mockGetCurrentUserQuestPoints.mockResolvedValue(1500);
      rerender(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('1500')).toBeTruthy();
      });
    });
  });

  describe('Events', () => {
    it('loads and displays upcoming events correctly', async () => {
      const mockEvents = [
        {
          id: 'event1',
          title: 'Test Event 1',
          description: 'Description 1',
          date: new Date('2024-03-15T10:00:00Z'),
          location: 'Location 1',
          members: [],
          tags: [],
          reward: 50,
          college: 'Test College',
        },
        {
          id: 'event2',
          title: 'Test Event 2',
          description: 'Description 2',
          date: new Date('2024-03-16T14:00:00Z'),
          location: 'Location 2',
          members: [],
          tags: [],
          reward: 75,
          college: 'Test College',
        },
      ];
      mockGetUpcomingEvents.mockResolvedValue(mockEvents);
      const { getByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('Test Event 1')).toBeTruthy();
        expect(getByText('Test Event 2')).toBeTruthy();
        expect(getByText('2')).toBeTruthy(); // Event count in stat card
      });
    });

    it('displays "No upcoming events" when there are no events', async () => {
      mockGetUpcomingEvents.mockResolvedValue([]);
      const { getByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('No upcoming events')).toBeTruthy();
      });
    });

    it('limits displayed events to 3 items', async () => {
      const mockEvents = Array.from({ length: 5 }, (_, i) => ({
        id: `event${i + 1}`,
        title: `Event ${i + 1}`,
        description: `Description ${i + 1}`,
        date: new Date(`2024-03-${15 + i}T10:00:00Z`),
        location: `Location ${i + 1}`,
        members: [],
        tags: [],
        reward: 50,
        college: 'Test College',
      }));
      mockGetUpcomingEvents.mockResolvedValue(mockEvents);
      const { getByText, queryByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('Event 1')).toBeTruthy();
        expect(getByText('Event 2')).toBeTruthy();
        expect(getByText('Event 3')).toBeTruthy();
        expect(queryByText('Event 4')).toBeNull();
        expect(queryByText('Event 5')).toBeNull();
      });
    });
  });

  describe('Tasks', () => {
    it('correctly filters pending tasks from completed ones', async () => {
      const mockTasks = [
        {
          id: 'task1',
          title: 'Test Task 1',
          description: 'Task description 1',
          complete: false,
          points: 100,
          dueDate: Timestamp.fromDate(new Date('2024-03-20T10:00:00Z')),
          tags: [],
        },
        {
          id: 'task2',
          title: 'Test Task 2',
          description: 'Task description 2',
          complete: false,
          points: 150,
          dueDate: Timestamp.fromDate(new Date('2024-03-21T15:00:00Z')),
          tags: [],
        },
        {
          id: 'task3',
          title: 'Completed Task',
          description: 'This task is complete',
          complete: true,
          points: 200,
          dueDate: Timestamp.fromDate(new Date('2024-03-18T12:00:00Z')),
          tags: [],
        },
      ];
      mockGetCurrentUserAllTasks.mockResolvedValue(mockTasks);
      const { getByText, queryByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('Test Task 1')).toBeTruthy();
        expect(getByText('Test Task 2')).toBeTruthy();
        expect(queryByText('Completed Task')).toBeNull();

        // StatCard should show count of 2 (only incomplete tasks)
        expect(getByText('2')).toBeTruthy();
      });
    });

    it('displays "No pending tasks" when there are no incomplete tasks', async () => {
      const completedTasks = [
        {
          id: 'task1',
          title: 'Completed Task',
          description: 'This task is complete',
          complete: true,
          points: 100,
          dueDate: Timestamp.fromDate(new Date('2024-03-20T10:00:00Z')),
          tags: [],
        },
      ];
      mockGetCurrentUserAllTasks.mockResolvedValue(completedTasks);
      const { getByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('No pending tasks')).toBeTruthy();
      });
    });

    it('limits displayed tasks to 3 items', async () => {
      const mockTasks = Array.from({ length: 5 }, (_, i) => ({
        id: `task${i + 1}`,
        title: `Task ${i + 1}`,
        description: `Description ${i + 1}`,
        complete: false,
        points: 100,
        dueDate: Timestamp.fromDate(new Date(`2024-03-${20 + i}T10:00:00Z`)),
        tags: [],
      }));
      mockGetCurrentUserAllTasks.mockResolvedValue(mockTasks);
      const { getByText, queryByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('Task 1')).toBeTruthy();
        expect(getByText('Task 2')).toBeTruthy();
        expect(getByText('Task 3')).toBeTruthy();
        expect(queryByText('Task 4')).toBeNull();
        expect(queryByText('Task 5')).toBeNull();
      });
    });
  });

  describe('Navigation and Routing', () => {
    it('should have clickable elements that trigger navigation', () => {
      const { getByText } = render(<DashboardScreen />);
      expect(getByText('UNSW Quest')).toBeTruthy();
      expect(getByText('Quick Access')).toBeTruthy();
      expect(mockPush).not.toHaveBeenCalled();
    });

    it('navigates to events when View All events is pressed', async () => {
      mockGetUpcomingEvents.mockResolvedValue([
        {
          id: 'event1',
          title: 'Test Event',
          description: 'Description',
          date: new Date('2024-03-15T10:00:00Z'),
          location: 'Location',
          members: [],
          tags: [],
          reward: 50,
          college: 'Test College',
        },
      ]);
      const { getAllByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getAllByText(/View All →/).length).toBe(2);
      });
      const viewAllLinks = getAllByText(/View All →/);
      pressClosestPressable(viewAllLinks[0]);
      expect(mockPush).toHaveBeenCalledWith('events');
    });

    it('navigates to tasks when View All tasks is pressed', async () => {
      mockGetCurrentUserAllTasks.mockResolvedValue([
        {
          id: 'task1',
          title: 'Test Task',
          description: 'Description',
          complete: false,
          points: 100,
          dueDate: Timestamp.fromDate(new Date('2024-03-20T10:00:00Z')),
          tags: [],
        },
      ]);
      const { getAllByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getAllByText(/View All →/).length).toBe(2);
      });
      const viewAllLinks = getAllByText(/View All →/);
      pressClosestPressable(viewAllLinks[1]);
      expect(mockPush).toHaveBeenCalledWith('tasks');
    });

    it('navigates to events when upcoming events stat card is pressed', async () => {
      const { getAllByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getAllByText('Upcoming Events').length).toBeGreaterThan(0);
      });
      const label = getAllByText('Upcoming Events')[0];
      pressClosestPressable(label);
      expect(mockPush).toHaveBeenCalledWith('events');
    });

    it('navigates to tasks when pending tasks stat card is pressed', async () => {
      const { getAllByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getAllByText('Pending Tasks').length).toBeGreaterThan(0);
      });
      const label = getAllByText('Pending Tasks')[0];
      pressClosestPressable(label);
      expect(mockPush).toHaveBeenCalledWith('tasks');
    });

    it('navigates to account when quest points stat card is pressed', async () => {
      mockGetCurrentUserQuestPoints.mockResolvedValue(500);
      const { getByText } = render(<DashboardScreen />);
      await waitFor(() => {
        expect(getByText('Quest Points')).toBeTruthy();
      });
      const label = getByText('Quest Points');
      pressClosestPressable(label);
      expect(mockPush).toHaveBeenCalledWith('account');
    });

    it('navigates via each quick access card', () => {
      const mapping: [string, string][] = [
        ['Games', 'gameshub'],
        ['Map', 'map'],
        ['Resources', 'resources'],
        ['Leaderboard', 'leaderboard'],
      ];
      const { getByText } = render(<DashboardScreen />);
      mapping.forEach(([label, route]) => {
        const textNode = getByText(label);
        pressClosestPressable(textNode);
        expect(mockPush).toHaveBeenCalledWith(route);
      });
      expect(mockPush).toHaveBeenCalledTimes(mapping.length);
    });

    it('navigates to events when an event tile is pressed', async () => {
      const mockEvents = [
        {
          id: 'event1',
          title: 'Clickable Event',
          description: 'Desc',
          date: new Date(),
          location: 'Loc',
          members: [],
          tags: [],
          reward: 10,
          college: 'Col',
        },
      ];
      mockGetUpcomingEvents.mockResolvedValue(mockEvents);
      const { getByText } = render(<DashboardScreen />);
      await waitFor(() => expect(getByText('Clickable Event')).toBeTruthy());
      const titleNode = getByText('Clickable Event');
      pressClosestPressable(titleNode);
      expect(mockPush).toHaveBeenCalledWith('events');
    });

    it('verifies router push mock is working correctly', () => {
      expect(mockPush).toBeDefined();
      expect(typeof mockPush).toBe('function');
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  describe('Error Handling and Edge Cases', () => {
    it('handles API errors gracefully', async () => {
      mockGetUpcomingEvents.mockRejectedValue(new Error('API Error'));
      mockGetCurrentUserAllTasks.mockRejectedValue(new Error('API Error'));
      mockGetCurrentUserQuestPoints.mockRejectedValue(new Error('API Error'));
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
      const { getByText } = render(<DashboardScreen />);
      expect(getByText('UNSW Quest')).toBeTruthy();
      expect(getByText('Quick Access')).toBeTruthy();
      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          'Error fetching dashboard data:',
          expect.any(Error),
        );
      });
      consoleSpy.mockRestore();
    });

    it('updates data when focus effect is triggered', async () => {
      const mockEvents = [
        {
          id: 'event1',
          title: 'Focused Event',
          description: 'Description',
          date: new Date('2024-03-15T10:00:00Z'),
          location: 'Location',
          members: [],
          tags: [],
          reward: 50,
          college: 'Test College',
        },
      ];
      mockGetUpcomingEvents.mockResolvedValue(mockEvents);
      mockGetCurrentUserQuestPoints.mockResolvedValue(500);
      render(<DashboardScreen />);
      await waitFor(() => {
        expect(mockGetUpcomingEvents).toHaveBeenCalled();
        expect(mockGetCurrentUserAllTasks).toHaveBeenCalled();
        expect(mockGetCurrentUserQuestPoints).toHaveBeenCalled();
      });
    });
  });
});
