import EventTile from '@/features/Dashboard/EventTile';
import { Event } from '@/types/Event';
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

process.env.TZ = 'UTC';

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

// Assert minutes (in local timezone) appear as :MM where MM are the actual local minutes of the date
const expectMinutesPresent = (text: string, date: Date) => {
  const minutes = date.getMinutes().toString().padStart(2, '0');
  expect(text).toMatch(new RegExp(`:${minutes}`));
};

// Helper to build expected formatted string exactly as component does
const formatExpected = (date: Date) =>
  date.toLocaleDateString('en-AU', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    hour: 'numeric',
    minute: '2-digit',
  });

describe('EventTile', () => {
  const baseDate = new Date('2024-03-15T10:00:00Z');
  const mockEvent: Event = {
    id: 'event-1',
    title: 'Test Event',
    description: 'This is a test event',
    date: baseDate,
    location: 'Test Location',
    members: [],
    tags: [],
    reward: 50,
    college: 'Test College',
  };

  const renderTile = (overrides: Partial<Event> = {}) => {
    const event: Event = { ...mockEvent, ...overrides };
    return render(<EventTile event={event} onPress={jest.fn()} />);
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders event title and exact formatted date/time', () => {
    const { getByText } = renderTile();
    expect(getByText('Test Event')).toBeTruthy();
    const expected = formatExpected(baseDate);
    const dateNode = getByText(expected);
    expect(dateNode.props.children).toBe(expected);
    expectMinutesPresent(String(dateNode.props.children), baseDate);
  });

  it('formats a specific known date/time exactly (timezone aware)', () => {
    const specific = new Date('2024-12-25T14:30:00Z');
    const { getByText } = renderTile({ date: specific });
    const expected = formatExpected(specific); // May reflect local tz day rollover
    const dateNode = getByText(expected);
    expect(dateNode.props.children).toBe(expected);
    expectMinutesPresent(String(dateNode.props.children), specific);
  });

  it('pads minutes with leading zero exactly', () => {
    const withFiveMinutes = new Date('2024-03-15T09:05:00Z');
    const { getByText } = renderTile({ date: withFiveMinutes });
    const expected = formatExpected(withFiveMinutes);
    const dateNode = getByText(expected);
    expect(dateNode.props.children).toBe(expected);
    expect(String(dateNode.props.children)).toMatch(/:05/);
  });

  it('calls onPress when tile is pressed (single press)', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<EventTile event={mockEvent} onPress={onPressMock} />);
    fireEvent.press(getByText('Test Event'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('calls onPress correct number of times for multiple presses', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<EventTile event={mockEvent} onPress={onPressMock} />);
    const target = getByText('Test Event');
    fireEvent.press(target);
    fireEvent.press(target);
    fireEvent.press(target);
    expect(onPressMock).toHaveBeenCalledTimes(3);
  });

  it('renders long event title without truncation', () => {
    const longTitle =
      'This is a very long event title that should still render correctly without breaking the layout';
    const { getByText } = renderTile({ title: longTitle });
    expect(getByText(longTitle)).toBeTruthy();
  });

  it('handles events without id gracefully', () => {
    const { getByText } = renderTile({ id: undefined });
    expect(getByText('Test Event')).toBeTruthy();
  });

  it('updates when event date changes (re-render) exactly', () => {
    const firstDate = new Date('2024-03-15T09:00:00Z');
    const secondDate = new Date('2024-03-16T11:15:00Z');
    const { rerender, getByText } = render(
      <EventTile event={{ ...mockEvent, date: firstDate }} onPress={jest.fn()} />,
    );
    const firstExpected = formatExpected(firstDate);
    expect(getByText(firstExpected).props.children).toBe(firstExpected);

    rerender(<EventTile event={{ ...mockEvent, date: secondDate }} onPress={jest.fn()} />);
    const secondExpected = formatExpected(secondDate);
    expect(getByText(secondExpected).props.children).toBe(secondExpected);
  });

  it('supports morning and afternoon times exactly', () => {
    const morning = new Date('2024-03-15T09:00:00Z');
    const afternoon = new Date('2024-03-15T15:45:00Z');

    const { getByText: getMorning } = renderTile({ date: morning });
    const morningExpected = formatExpected(morning);
    expect(getMorning(morningExpected).props.children).toBe(morningExpected);

    const { getByText: getAfternoon } = renderTile({ date: afternoon });
    const afternoonExpected = formatExpected(afternoon);
    expect(getAfternoon(afternoonExpected).props.children).toBe(afternoonExpected);
  });

  it('renders with minimal event data exact date/time', () => {
    const minimal: Event = {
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
    const { getByText } = render(<EventTile event={minimal} onPress={jest.fn()} />);
    expect(getByText('Minimal')).toBeTruthy();
    const expected = formatExpected(minimal.date);
    expect(getByText(expected).props.children).toBe(expected);
  });
});
