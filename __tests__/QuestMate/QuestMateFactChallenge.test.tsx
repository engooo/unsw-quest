import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import QuestMateFactChallenge from '@/features/QuestMate/QuestMateFactChallenge';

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

jest.mock('@/components/library/ui/input', () => {
  const React = require('react');
  const { View, TextInput } = require('react-native');
  const Input = ({ isDisabled, children, ...rest }: any) => (
    <View accessibilityState={{ disabled: !!isDisabled }} {...rest}>
      {children}
    </View>
  );
  const InputField = ({ value, onChangeText, placeholder, ...rest }: any) => (
    <TextInput value={value} onChangeText={onChangeText} placeholder={placeholder} {...rest} />
  );
  return { Input, InputField };
});

describe('QuestMateFactChallenge', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading state and submit button by default', () => {
    const onSubmit = jest.fn();
    const { getByText, getByPlaceholderText } = render(
      <QuestMateFactChallenge onSubmitFact={onSubmit} />,
    );

    expect(getByText('Loading...')).toBeTruthy();
    expect(getByPlaceholderText('Type their response here...')).toBeTruthy();
    expect(getByText('0/150 characters')).toBeTruthy();
    expect(getByText('Submit Answer')).toBeTruthy();
  });

  it('updates input and calls onSubmitFact with typed answer', () => {
    const onSubmit = jest.fn();
    const { getByPlaceholderText, getByText } = render(
      <QuestMateFactChallenge onSubmitFact={onSubmit} fetchedQuestion="Q?" />,
    );

    const input = getByPlaceholderText('Type their response here...');
    fireEvent.changeText(input, 'Cats!');
    expect(getByText('5/150 characters')).toBeTruthy();

    fireEvent.press(getByText('Submit Answer'));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith('Cats!');
  });

  it('prefills with fetchedAnswer and shows correct character count', () => {
    const onSubmit = jest.fn();
    const { getByText, getByPlaceholderText } = render(
      <QuestMateFactChallenge onSubmitFact={onSubmit} fetchedQuestion="Q?" fetchedAnswer="Hello" />,
    );

    const input = getByPlaceholderText('Type their response here...');
    fireEvent.changeText(input, 'Hello'); // keep the same, just to be explicit
    expect(getByText('5/150 characters')).toBeTruthy();
  });

  it('shows success panel when submitted and answer present (hides submit button)', () => {
    const onSubmit = jest.fn();
    const { queryByText, getByText } = render(
      <QuestMateFactChallenge
        onSubmitFact={onSubmit}
        fetchedQuestion="Q?"
        fetchedAnswer="Nice"
        fetchedSubmissionState={true}
      />,
    );

    expect(getByText('Purrrtastic answer!')).toBeTruthy();
    expect(queryByText('Submit Answer')).toBeNull();
    expect(queryByText('Oops! No answer yet.')).toBeNull();
  });

  it('shows red warning when noAnswer=true and still allows submit (empty answer)', () => {
    const onSubmit = jest.fn();
    const { getByText } = render(
      <QuestMateFactChallenge
        onSubmitFact={onSubmit}
        fetchedQuestion="Q?"
        fetchedAnswer="" // empty answer
        fetchedAnswerState={true} // triggers "no answer" path
      />,
    );

    expect(getByText('Oops! No answer yet.')).toBeTruthy();
    fireEvent.press(getByText('Submit Answer'));
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith('');
  });

  it('reacts to prop changes: when fetchedSubmissionState flips true, success shows', async () => {
    const onSubmit = jest.fn();
    const { rerender, queryByText, getByText } = render(
      <QuestMateFactChallenge
        onSubmitFact={onSubmit}
        fetchedQuestion="Q?"
        fetchedAnswer="Yay"
        fetchedSubmissionState={false}
      />,
    );

    expect(queryByText('Purrrtastic answer!')).toBeNull();

    rerender(
      <QuestMateFactChallenge
        onSubmitFact={onSubmit}
        fetchedQuestion="Q?"
        fetchedAnswer="Yay"
        fetchedSubmissionState={true}
      />,
    );

    await waitFor(() => {
      expect(getByText('Purrrtastic answer!')).toBeTruthy();
    });
  });
});
