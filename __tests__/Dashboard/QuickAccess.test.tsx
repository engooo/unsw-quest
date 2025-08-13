import { Text } from '@/components/library/ui/text';
import QuickAccessCard, { QuickCardProps } from '@/features/Dashboard/QuickAccess';
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

describe('QuickAccessCard', () => {
  const mockOnPress = jest.fn();

  const defaultProps: QuickCardProps = {
    label: 'Test Label',
    description: 'Test Description',
    icon: <Text>🎮</Text>,
    onPress: mockOnPress,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders correctly with all props', () => {
    const { getByText } = render(<QuickAccessCard {...defaultProps} />);

    expect(getByText('Test Label')).toBeTruthy();
    expect(getByText('Test Description')).toBeTruthy();
    expect(getByText('🎮')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const { getByText } = render(<QuickAccessCard {...defaultProps} />);

    fireEvent.press(getByText('Test Label'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('renders with different icons', () => {
    const iconVariations = [
      { icon: <Text>📚</Text>, expected: '📚' },
      { icon: <Text>🎯</Text>, expected: '🎯' },
      { icon: <Text>🏆</Text>, expected: '🏆' },
    ];

    iconVariations.forEach(({ icon, expected }) => {
      const { getByText } = render(<QuickAccessCard {...defaultProps} icon={icon} />);
      expect(getByText(expected)).toBeTruthy();
    });
  });

  it('renders with long labels', () => {
    const longLabel = 'This is a very long label that should still render correctly';
    const { getByText } = render(<QuickAccessCard {...defaultProps} label={longLabel} />);

    expect(getByText(longLabel)).toBeTruthy();
  });

  it('renders with long descriptions', () => {
    const longDescription =
      'This is a very long description that should still render correctly in the card component without breaking the layout';
    const { getByText } = render(
      <QuickAccessCard {...defaultProps} description={longDescription} />,
    );

    expect(getByText(longDescription)).toBeTruthy();
  });

  it('renders with empty description', () => {
    const { getByText, queryByText } = render(<QuickAccessCard {...defaultProps} description="" />);

    expect(getByText('Test Label')).toBeTruthy();
    expect(queryByText('Test Description')).toBeNull();
  });

  it('handles multiple quick press events', () => {
    const { getByText } = render(<QuickAccessCard {...defaultProps} />);

    const pressableElement = getByText('Test Label');
    fireEvent.press(pressableElement);
    fireEvent.press(pressableElement);
    fireEvent.press(pressableElement);

    expect(mockOnPress).toHaveBeenCalledTimes(3);
  });

  it('renders correctly with minimal props', () => {
    const minimalProps = {
      label: 'Min',
      description: 'Desc',
      icon: <Text>🔥</Text>,
      route: 'min',
      onPress: mockOnPress,
    };

    const { getByText } = render(<QuickAccessCard {...minimalProps} />);

    expect(getByText('Min')).toBeTruthy();
    expect(getByText('Desc')).toBeTruthy();
    expect(getByText('🔥')).toBeTruthy();
  });

  it('renders with special characters in text', () => {
    const specialProps = {
      label: 'Test & Label!',
      description: 'Test @ Description #1',
      icon: <Text>💻</Text>,
      route: 'special',
      onPress: mockOnPress,
    };

    const { getByText } = render(<QuickAccessCard {...specialProps} />);

    expect(getByText('Test & Label!')).toBeTruthy();
    expect(getByText('Test @ Description #1')).toBeTruthy();
  });
});
