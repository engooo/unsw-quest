import StatCard from '@/features/Dashboard/StatCard';
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';

describe('StatCard', () => {
  const defaultProps = {
    label: 'Test Stat',
    value: 42,
  };

  it('renders correctly with basic props', () => {
    const { getByText } = render(<StatCard {...defaultProps} />);

    expect(getByText('Test Stat')).toBeTruthy();
    expect(getByText('42')).toBeTruthy();
  });

  it('renders with string value', () => {
    const { getByText } = render(<StatCard label="String Value" value="test" />);

    expect(getByText('String Value')).toBeTruthy();
    expect(getByText('test')).toBeTruthy();
  });

  it('renders with zero value', () => {
    const { getByText } = render(<StatCard label="Zero Value" value={0} />);

    expect(getByText('Zero Value')).toBeTruthy();
    expect(getByText('0')).toBeTruthy();
  });

  it('calls onPress when pressable is tapped', () => {
    const onPressMock = jest.fn();
    const { getByText } = render(<StatCard {...defaultProps} onPress={onPressMock} />);

    fireEvent.press(getByText('Test Stat'));
    expect(onPressMock).toHaveBeenCalledTimes(1);
  });

  it('does not crash when onPress is not provided', () => {
    const { getByText } = render(<StatCard {...defaultProps} />);

    // Should not throw error when pressed
    expect(() => {
      fireEvent.press(getByText('Test Stat'));
    }).not.toThrow();
  });

  it('renders with long labels correctly', () => {
    const longLabel = 'This is a very long label that should still render correctly';
    const { getByText } = render(<StatCard label={longLabel} value={123} />);

    expect(getByText(longLabel)).toBeTruthy();
    expect(getByText('123')).toBeTruthy();
  });

  it('renders with large numbers', () => {
    const { getByText } = render(<StatCard label="Large Number" value={999999} />);

    expect(getByText('Large Number')).toBeTruthy();
    expect(getByText('999999')).toBeTruthy();
  });
});
