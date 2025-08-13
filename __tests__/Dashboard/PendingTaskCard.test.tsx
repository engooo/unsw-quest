import PendingTaskCard from '@/features/Dashboard/PendingTaskCard';
import { fireEvent, render } from '@testing-library/react-native';
import { Timestamp } from 'firebase/firestore';
import React from 'react';

// Mock expo-router
const mockPush = jest.fn();
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

// Correctly mock date utils (formatRelativeDueDate) used by the component
jest.mock('@/utils/dateUtils', () => ({
  __esModule: true,
  formatRelativeDueDate: jest.fn((date: Date) => {
    const now = new Date();
    // Normalize to midnight for consistent day diff
    const startOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const diffMs = startOf(date).getTime() - startOf(now).getTime();
    const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    if (diffDays > 1) return `Due in ${diffDays} days`;
    if (diffDays === -1) return 'Due yesterday';
    return `Overdue by ${Math.abs(diffDays)} days`;
  }),
}));

describe('PendingTaskCard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  const defaultProps = {
    title: 'Test Task',
    dueDate: Timestamp.fromDate(new Date('2024-03-20T10:00:00Z')),
    points: 50,
  };

  it('renders correctly with all props', () => {
    const { getByText } = render(<PendingTaskCard {...defaultProps} />);

    expect(getByText('Test Task')).toBeTruthy();
    expect(getByText('+50 QP')).toBeTruthy();
  });

  it('renders without points when points is undefined', () => {
    const { getByText, queryByText } = render(
      <PendingTaskCard title="Test Task" dueDate={defaultProps.dueDate} points={undefined} />,
    );

    expect(getByText('Test Task')).toBeTruthy();
    expect(queryByText(/QP/)).toBeNull();
  });

  it('renders without points when points is null', () => {
    const { getByText, queryByText } = render(
      <PendingTaskCard title="Test Task" dueDate={defaultProps.dueDate} points={null as any} />,
    );

    expect(getByText('Test Task')).toBeTruthy();
    expect(queryByText(/QP/)).toBeNull();
  });

  it('renders without points when points is NaN', () => {
    const { getByText, queryByText } = render(
      <PendingTaskCard title="Test Task" dueDate={defaultProps.dueDate} points={NaN} />,
    );

    expect(getByText('Test Task')).toBeTruthy();
    expect(queryByText(/QP/)).toBeNull();
  });

  it('renders with zero points', () => {
    const { getByText } = render(
      <PendingTaskCard title="Test Task" dueDate={defaultProps.dueDate} points={0} />,
    );

    expect(getByText('Test Task')).toBeTruthy();
    expect(getByText('+0 QP')).toBeTruthy();
  });

  it('navigates to tasks screen when pressed', () => {
    const { getByText } = render(<PendingTaskCard {...defaultProps} />);

    fireEvent.press(getByText('Test Task'));
    expect(mockPush).toHaveBeenCalledWith('/tasks');
  });

  it('formats due date correctly', () => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 3);

    const { getByText } = render(
      <PendingTaskCard title="Future Task" dueDate={Timestamp.fromDate(futureDate)} points={25} />,
    );

    expect(getByText('Due in 3 days')).toBeTruthy();
  });

  it('handles overdue tasks with red text', () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 2);

    const { getByText } = render(
      <PendingTaskCard title="Overdue Task" dueDate={Timestamp.fromDate(pastDate)} points={10} />,
    );

    expect(getByText('Overdue by 2 days')).toBeTruthy();

    // Check if the text has red styling (this depends on the className being applied)
    const dueDateText = getByText('Overdue by 2 days');
    expect(dueDateText.props.className).toContain('text-red-500');
  });

  it('handles due today correctly', () => {
    const today = new Date();

    const { getByText } = render(
      <PendingTaskCard title="Today Task" dueDate={Timestamp.fromDate(today)} points={30} />,
    );

    expect(getByText('Due today')).toBeTruthy();
  });

  it('renders with long task title', () => {
    const longTitle =
      'This is a very long task title that should still render correctly without breaking the layout of the card component';

    const { getByText } = render(
      <PendingTaskCard title={longTitle} dueDate={defaultProps.dueDate} points={15} />,
    );

    expect(getByText(longTitle)).toBeTruthy();
  });

  it('renders with large point values', () => {
    const { getByText } = render(
      <PendingTaskCard title="High Value Task" dueDate={defaultProps.dueDate} points={999} />,
    );

    expect(getByText('High Value Task')).toBeTruthy();
    expect(getByText('+999 QP')).toBeTruthy();
  });
});
