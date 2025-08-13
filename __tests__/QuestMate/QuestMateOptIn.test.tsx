import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import QuestMateOptIn from '@/features/QuestMate/QuestMateOptIn';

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
  const ButtonText = ({ children }: any) => <Text>{children}</Text>;
  return { Button, ButtonText };
});

jest.mock('@/components/library/ui/modal', () => {
  const React = require('react');
  const { View } = require('react-native');
  const Modal = ({ isOpen, children }: any) => (isOpen ? <View>{children}</View> : null);
  const ModalBackdrop = ({ children }: any) => <View>{children}</View>;
  const ModalContent = ({ children }: any) => <View>{children}</View>;
  const ModalHeader = ({ children }: any) => <View>{children}</View>;
  const ModalBody = ({ children }: any) => <View>{children}</View>;
  const ModalFooter = ({ children }: any) => <View>{children}</View>;
  const ModalCloseButton = (props: any) => <View {...props} />;
  return {
    Modal,
    ModalBackdrop,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    ModalCloseButton,
  };
});

describe('QuestMateOptIn', () => {
  it('does not render when isOpen=false', () => {
    const { queryByText } = render(
      <QuestMateOptIn isOpen={false} onClose={jest.fn()} onConfirm={jest.fn()} />,
    );
    expect(queryByText(/Join This Week\?/i)).toBeNull();
    expect(queryByText(/Yes, count me in/i)).toBeNull();
  });

  it('renders header and message when open', () => {
    const { getByText } = render(
      <QuestMateOptIn isOpen onClose={jest.fn()} onConfirm={jest.fn()} />,
    );
    expect(getByText(/Join This Week\?/i)).toBeTruthy();
    expect(getByText(/Would you like to participate in QuestMate this week\?/i)).toBeTruthy();
    expect(getByText(/Yes, count me in/i)).toBeTruthy();
    expect(getByText(/No, thanks/i)).toBeTruthy();
  });

  it('calls onClose when pressing "No, thanks"', () => {
    const onClose = jest.fn();
    const { getByText } = render(<QuestMateOptIn isOpen onClose={onClose} onConfirm={jest.fn()} />);
    fireEvent.press(getByText(/No, thanks/i));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onConfirm when pressing "Yes, count me in"', () => {
    const onConfirm = jest.fn();
    const { getByText } = render(
      <QuestMateOptIn isOpen onClose={jest.fn()} onConfirm={onConfirm} />,
    );
    fireEvent.press(getByText(/Yes, count me in/i));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });
});
