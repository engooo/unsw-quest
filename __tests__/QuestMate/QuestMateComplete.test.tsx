import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import QuestMateComplete from '@/features/QuestMate/QuestMateComplete';

jest.mock('@expo/vector-icons', () => ({
  Ionicons: () => null,
}));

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

describe('QuestMateComplete', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders heading and copy', () => {
    const { getByText } = render(<QuestMateComplete />);

    expect(getByText('Challenge Completed!')).toBeTruthy();
    expect(
      getByText('You have earned yourself 100 Quest Points for smashing this challenge! 🎉'),
    ).toBeTruthy();
    expect(
      getByText('Come back next week to meet your next mate and take on a new mission.'),
    ).toBeTruthy();
    expect(getByText('Return Home')).toBeTruthy();
  });

  it('calls router.back when "Return Home" is pressed', () => {
    const { getByText } = render(<QuestMateComplete />);
    fireEvent.press(getByText('Return Home'));
    expect(mockRouter.back).toHaveBeenCalledTimes(1);
  });
});
