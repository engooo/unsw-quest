import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import QuestMateSubmit from '@/features/QuestMate/QuestMateSubmit';
import { getUserId } from '@/services/userService';
import { hasAnsweredToday, hasPhotoTakenToday } from '@/services/questMateService';

jest.mock('@expo/vector-icons', () => ({
  Ionicons: () => null,
}));

// Make Button observable + block presses when disabled
jest.mock('@/components/library/ui/button', () => {
  const React = require('react');
  const { Pressable, Text } = require('react-native');
  const Button = ({ onPress, isDisabled, children, testID = 'qm-submit-button', ...rest }: any) => (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityState={{ disabled: !!isDisabled }}
      onPress={isDisabled ? undefined : onPress}
      {...rest}
    >
      {children}
    </Pressable>
  );
  const ButtonText = ({ children, ...rest }: any) => <Text {...rest}>{children}</Text>;
  return { Button, ButtonText };
});

// Service mocks
jest.mock('@/services/userService', () => ({
  getUserId: jest.fn(),
}));
jest.mock('@/services/questMateService', () => ({
  hasAnsweredToday: jest.fn(),
  hasPhotoTakenToday: jest.fn(),
}));

const mGetUserId = getUserId as jest.MockedFunction<typeof getUserId>;
const mHasAnsweredToday = hasAnsweredToday as jest.MockedFunction<typeof hasAnsweredToday>;
const mHasPhotoTakenToday = hasPhotoTakenToday as jest.MockedFunction<typeof hasPhotoTakenToday>;

describe('QuestMateSubmit', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('keeps button disabled if userId missing (early return)', async () => {
    mGetUserId.mockResolvedValueOnce(null as any);
    const onSubmit = jest.fn();

    const { getByTestId } = render(
      <QuestMateSubmit hasPhotoTaken={true} hasAnswer={true} onSubmitChallenge={onSubmit} />,
    );

    const btn = getByTestId('qm-submit-button');

    await waitFor(() => {
      expect(btn.props.accessibilityState?.disabled).toBe(true);
    });

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('enables button when both checks return true from services', async () => {
    mGetUserId.mockResolvedValueOnce('u1');
    mHasAnsweredToday.mockResolvedValueOnce(true);
    mHasPhotoTakenToday.mockResolvedValueOnce(true);

    const onSubmit = jest.fn();

    const { getByTestId } = render(
      <QuestMateSubmit hasPhotoTaken={false} hasAnswer={false} onSubmitChallenge={onSubmit} />,
    );

    const btn = getByTestId('qm-submit-button');

    await waitFor(() => {
      expect(btn.props.accessibilityState?.disabled).toBe(false);
    });

    fireEvent.press(btn);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('falls back to props when services return false (enabled)', async () => {
    mGetUserId.mockResolvedValueOnce('u1');
    mHasAnsweredToday.mockResolvedValueOnce(false);
    mHasPhotoTakenToday.mockResolvedValueOnce(false);

    const onSubmit = jest.fn();

    const { getByTestId } = render(
      <QuestMateSubmit hasPhotoTaken={true} hasAnswer={true} onSubmitChallenge={onSubmit} />,
    );

    const btn = getByTestId('qm-submit-button');

    await waitFor(() => {
      expect(btn.props.accessibilityState?.disabled).toBe(false);
    });

    fireEvent.press(btn);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('remains disabled if only one of photo/answer is true', async () => {
    mGetUserId.mockResolvedValueOnce('u1');
    mHasAnsweredToday.mockResolvedValueOnce(true);
    mHasPhotoTakenToday.mockResolvedValueOnce(false);

    const onSubmit = jest.fn();

    const { getByTestId } = render(
      <QuestMateSubmit hasPhotoTaken={false} hasAnswer={true} onSubmitChallenge={onSubmit} />,
    );

    const btn = getByTestId('qm-submit-button');

    await waitFor(() => {
      expect(btn.props.accessibilityState?.disabled).toBe(true);
    });

    // Do NOT press when disabled
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('logs errors; button stays disabled with current implementation', async () => {
    mGetUserId.mockResolvedValueOnce('u1');
    mHasAnsweredToday.mockRejectedValueOnce(new Error('boom'));
    mHasPhotoTakenToday.mockRejectedValueOnce(new Error('kaboom'));

    const errSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const onSubmit = jest.fn();

    const { getByTestId } = render(
      <QuestMateSubmit hasPhotoTaken={true} hasAnswer={true} onSubmitChallenge={onSubmit} />,
    );

    const btn = getByTestId('qm-submit-button');

    await waitFor(() => {
      expect(btn.props.accessibilityState?.disabled).toBe(true); // current behavior
      expect(errSpy).toHaveBeenCalled();
    });

    // Do NOT press when disabled
    expect(onSubmit).not.toHaveBeenCalled();

    errSpy.mockRestore();
  });
});
