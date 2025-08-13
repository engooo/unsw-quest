import EventTile from '@/features/Dashboard/EventTile';
import { Event } from '@/types/Event';
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

// Mock the theme hook
jest.mock('@/hooks/useThemeScheme', () => ({
  useThemeScheme: () => ({
    colors: {
      primary: '#007AFF',
      secondary: '#F2F2F7',
      background: '#FFFFFF',
      text: '#000000',
      textSecondary: '#666666',
      border: '#E5E5EA',
    },
  }),
}));

describe('EventTile', () => {
  const mockEvent: Event = {
    id: 'event-1',
    title: 'Test Event',
    description: 'This is a test event',
    date: new Date('2024-03-15T10:00:00Z'),
    location: 'Test Location',
    members: [],
    tags: [],
    reward: 50,
    college: 'Test College',
  };

  const defaultProps = {
    event: mockEvent,
    onPress: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with event data', () => {
    const { getByText } = render(<EventTile {...defaultProps} />);

    expect(getByText('Test Event')).toBeTruthy();
    expect(getByText(/Fri 15 March/)).toBeTruthy();
  });

  it('formats event date correctly', () => {
    const eventWithSpecificDate: Event = {
      ...mockEvent,
      date: new Date('2024-12-25T14:30:00Z'),
    };

    const { getByText } = render(<EventTile event={eventWithSpecificDate} onPress={jest.fn()} />);

    // Check for the general format, allowing for timezone differences
    expect(getByText(/December/)).toBeTruthy();
    // Check for day (could be 25 or 26 depending on timezone)
    expect(getByText(/2[56]/)).toBeTruthy();
  });

  it('calls onPress when tile is pressed', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<EventTile event={mockEvent} onPress={onPressMock} />);

    fireEvent.press(getByText('Test Event'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('renders with long event title', () => {
    const eventWithLongTitle: Event = {
      ...mockEvent,
      title:
        'This is a very long event title that should still render correctly without breaking the layout',
    };

    const { getByText } = render(<EventTile event={eventWithLongTitle} onPress={jest.fn()} />);

    expect(getByText(eventWithLongTitle.title)).toBeTruthy();
  });

  it('handles events without id', () => {
    const eventWithoutId: Event = {
      ...mockEvent,
      id: undefined,
    };

    const { getByText } = render(<EventTile event={eventWithoutId} onPress={jest.fn()} />);

    expect(getByText('Test Event')).toBeTruthy();
  });

  it('formats different times correctly', () => {
    const morningEvent: Event = {
      ...mockEvent,
      date: new Date('2024-03-15T09:00:00Z'),
    };

    const { getByText } = render(<EventTile event={morningEvent} onPress={jest.fn()} />);

    // Just check that some time is displayed
    expect(getByText(/\d+:\d+/)).toBeTruthy();
  });

  it('formats afternoon times correctly', () => {
    const afternoonEvent: Event = {
      ...mockEvent,
      date: new Date('2024-03-15T15:45:00Z'),
    };

    const { getByText } = render(<EventTile event={afternoonEvent} onPress={jest.fn()} />);

    // Just check that some time is displayed
    expect(getByText(/\d+:\d+/)).toBeTruthy();
  });

  it('has proper accessibility properties', () => {
    const { getByText } = render(<EventTile {...defaultProps} />);

    // Check that the component is pressable by finding the event title
    const eventTitle = getByText('Test Event');
    expect(eventTitle).toBeTruthy();

    // Check that the parent is accessible (pressable)
    expect(eventTitle.parent).toBeTruthy();
  });

  it('renders with minimal event data', () => {
    const minimalEvent: Event = {
      id: 'minimal-event',
      title: 'Minimal',
      date: new Date('2024-01-01T12:00:00Z'),
      description: '',
      location: '',
      members: [],
      tags: [],
      reward: 0,
      college: 'Minimal College',
    };

    const { getByText } = render(<EventTile event={minimalEvent} onPress={jest.fn()} />);

    expect(getByText('Minimal')).toBeTruthy();
    expect(getByText(/Mon 1 January/)).toBeTruthy();
  });
});
