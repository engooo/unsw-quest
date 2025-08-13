import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import QuestMateLoading from '@/features/QuestMate/QuestMateLoading';

jest.mock('@/components/library/ui/button', () => {
  const React = require('react');
  const { Pressable, Text } = require('react-native');
  const Button = ({ onPress, children, ...rest }: any) => (
    <Pressable accessibilityRole="button" onPress={onPress} {...rest}>
      {children}
    </Pressable>
  );
  const ButtonText = ({ children, ...rest }: any) => <Text {...rest}>{children}</Text>;
  return { Button, ButtonText };
});

const mockRouter = {
  back: jest.fn(),
  push: jest.fn(),
  replace: jest.fn(),
};
jest.mock('expo-router', () => ({
  useRouter: () => mockRouter,
}));

describe('QuestMateLoading', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading copy and return button', () => {
    const { getByText } = render(<QuestMateLoading />);

    expect(getByText('No QuestMate just yet... ')).toBeTruthy();
    expect(getByText('Check back soon to meet your match!')).toBeTruthy();
    expect(getByText('Return Home')).toBeTruthy();
  });

  it('navigates back when "Return Home" is pressed', () => {
    const { getByText } = render(<QuestMateLoading />);
    fireEvent.press(getByText('Return Home'));
    expect(mockRouter.back).toHaveBeenCalledTimes(1);
  });
});
