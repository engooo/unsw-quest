import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import QuestMateScreen from '@/features/QuestMate/QuestMateScreen';
import {
  hasCompletedChallenge,
  hasOptedInForWeek,
  optInForWeek,
  tryMatchQuestMate,
  markChallengeComplete,
  getQuestMate,
  hasPhotoTakenToday,
  fetchPhotoTaken,
  fetchFunFactAnswer,
  fetchRandomQuestion,
  getUserData,
  uploadQuestmatePhoto,
} from '@/services/questMateService';
import { addCurrentUserPoints } from '@/services/userService';

jest.mock('@/services/questMateService', () => ({
  hasCompletedChallenge: jest.fn(),
  hasOptedInForWeek: jest.fn(),
  optInForWeek: jest.fn(),
  tryMatchQuestMate: jest.fn(),
  markChallengeComplete: jest.fn(),
  getQuestMate: jest.fn(),
  hasPhotoTakenToday: jest.fn(),
  fetchPhotoTaken: jest.fn(),
  fetchFunFactAnswer: jest.fn(),
  fetchRandomQuestion: jest.fn(),
  saveFunFactAnswer: jest.fn(),
  getUserData: jest.fn(),
  uploadQuestmatePhoto: jest.fn(),
}));

jest.mock('@/services/userService', () => ({
  addCurrentUserPoints: jest.fn(),
}));

jest.mock('expo-router', () => ({
  useRouter: () => ({ back: jest.fn(), push: jest.fn(), replace: jest.fn() }),
}));

jest.mock('@/features/QuestMate/QuestMateHeader', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return { __esModule: true, default: () => <Text testID="header">Header</Text> };
});

jest.mock('@/features/QuestMate/QuestMateProfileCard', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return {
    __esModule: true,
    default: ({ mateData }: any) => <Text testID="profile">{mateData?.name ?? 'NoName'}</Text>,
  };
});

jest.mock('@/features/QuestMate/QuestMatePhotoChallenge', () => {
  const React = require('react');
  const { Pressable, Text } = require('react-native');
  return {
    __esModule: true,
    default: ({ onPhotoSubmission }: any) => (
      <Pressable testID="photo-submit" onPress={() => onPhotoSubmission('uri://photo')}>
        <Text>Photo</Text>
      </Pressable>
    ),
  };
});

jest.mock('@/features/QuestMate/QuestMateFactChallenge', () => {
  const React = require('react');
  const { Pressable, Text } = require('react-native');
  return {
    __esModule: true,
    default: ({ onSubmitFact }: any) => (
      <Pressable testID="fact-submit" onPress={() => onSubmitFact('Nice answer')}>
        <Text>Fact</Text>
      </Pressable>
    ),
  };
});

jest.mock('@/features/QuestMate/QuestMateSubmit', () => {
  const React = require('react');
  const { Pressable, Text } = require('react-native');
  return {
    __esModule: true,
    default: ({ onSubmitChallenge, hasPhotoTaken, hasAnswer }: any) => (
      <Pressable
        testID="submit"
        accessibilityRole="button"
        accessibilityState={{ disabled: !(hasPhotoTaken && hasAnswer) }}
        onPress={!(hasPhotoTaken && hasAnswer) ? undefined : onSubmitChallenge}
      >
        <Text>Submit</Text>
      </Pressable>
    ),
  };
});

jest.mock('@/features/QuestMate/QuestMateOptIn', () => {
  const React = require('react');
  const { View, Pressable, Text } = require('react-native');
  return {
    __esModule: true,
    default: ({ isOpen, onConfirm, onClose }: any) =>
      isOpen ? (
        <View accessibilityLabel="optin">
          <Pressable testID="optin-confirm" onPress={onConfirm}>
            <Text>Confirm</Text>
          </Pressable>
          <Pressable testID="optin-decline" onPress={onClose}>
            <Text>Decline</Text>
          </Pressable>
        </View>
      ) : null,
  };
});

jest.mock('@/features/QuestMate/QuestMateComplete', () => {
  const React = require('react');
  const { Text } = require('react-native');
  return { __esModule: true, default: () => <Text accessibilityLabel="complete" /> };
});

jest.mock('@/features/QuestMate/QuestMateLoading', () => {
  const React = require('react');
  const { Text } = require('react-native');
  const Loader = () => <Text accessibilityLabel="loading">Loading…</Text>;
  return { __esModule: true, default: Loader };
});

const mHasCompletedChallenge = hasCompletedChallenge as jest.MockedFunction<
  typeof hasCompletedChallenge
>;
const mHasOptedInForWeek = hasOptedInForWeek as jest.MockedFunction<typeof hasOptedInForWeek>;
const mOptInForWeek = optInForWeek as jest.MockedFunction<typeof optInForWeek>;
const mTryMatchQuestMate = tryMatchQuestMate as jest.MockedFunction<typeof tryMatchQuestMate>;
const mMarkChallenge = markChallengeComplete as jest.MockedFunction<typeof markChallengeComplete>;
const mGetQuestMate = getQuestMate as jest.MockedFunction<typeof getQuestMate>;
const mHasPhotoTakenToday = hasPhotoTakenToday as jest.MockedFunction<typeof hasPhotoTakenToday>;
const mFetchPhotoTaken = fetchPhotoTaken as jest.MockedFunction<typeof fetchPhotoTaken>;
const mFetchFunFactAnswer = fetchFunFactAnswer as jest.MockedFunction<typeof fetchFunFactAnswer>;
const mFetchRandomQuestion = fetchRandomQuestion as jest.MockedFunction<typeof fetchRandomQuestion>;
const mGetUserData = getUserData as jest.MockedFunction<typeof getUserData>;
const mUploadPhoto = uploadQuestmatePhoto as jest.MockedFunction<typeof uploadQuestmatePhoto>;
const mAddPoints = addCurrentUserPoints as jest.MockedFunction<typeof addCurrentUserPoints>;

beforeEach(() => {
  jest.clearAllMocks();
  mHasCompletedChallenge.mockResolvedValue(false);
  mHasOptedInForWeek.mockResolvedValue(false);
  mGetQuestMate.mockResolvedValue(null);
  mHasPhotoTakenToday.mockResolvedValue(false);
  mFetchPhotoTaken.mockResolvedValue(null);
  mFetchFunFactAnswer.mockResolvedValue('');
  mFetchRandomQuestion.mockResolvedValue('Q?');
  mGetUserData.mockResolvedValue({ name: 'Mate', avatarUrl: 'x', college: 'UNSW' } as any);
  mUploadPhoto.mockResolvedValue('uri://uploaded');
});

describe('QuestMateScreen', () => {
  it('shows Opt-In when user has not opted in', async () => {
    const { getByLabelText, getByTestId, queryByLabelText } = render(<QuestMateScreen />);

    // initial render may show loading, eventually opt-in appears
    await waitFor(() => expect(getByLabelText('optin')).toBeTruthy());

    // No "complete" yet
    expect(queryByLabelText('complete')).toBeNull();

    // Decline triggers onClose
    fireEvent.press(getByTestId('optin-decline'));
    // We don’t assert router.back() here; screen logic hides itself after decline.
  });

  it('confirming opt-in calls services and may show loading while matching', async () => {
    // not opted in initially
    mHasOptedInForWeek.mockResolvedValueOnce(false);
    // when confirming, no match found yet
    mGetQuestMate.mockResolvedValueOnce(null);

    const { getByTestId, getByLabelText } = render(<QuestMateScreen />);

    await waitFor(() => getByTestId('optin-confirm'));
    fireEvent.press(getByTestId('optin-confirm'));

    await waitFor(() => {
      expect(mOptInForWeek).toHaveBeenCalled();
      expect(mTryMatchQuestMate).toHaveBeenCalled();
    });

    // After confirm with no match → loading
    await waitFor(() => expect(getByLabelText('loading')).toBeTruthy());
  });

  it('shows Complete screen when challenge already completed', async () => {
    mHasCompletedChallenge.mockResolvedValueOnce(true);

    const { getByLabelText } = render(<QuestMateScreen />);
    await waitFor(() => expect(getByLabelText('complete')).toBeTruthy());
  });

  it('renders matched flow and can complete challenge', async () => {
    mHasOptedInForWeek.mockResolvedValue(true);
    mHasCompletedChallenge.mockResolvedValue(false);
    mGetQuestMate.mockResolvedValue('mate-1');

    const { getByTestId, findByTestId, queryByLabelText } = render(<QuestMateScreen />);

    await findByTestId('submit');

    expect(queryByLabelText('loading')).toBeNull();
    fireEvent.press(getByTestId('photo-submit'));
    fireEvent.press(getByTestId('fact-submit'));

    // submit should now be enabled per mocked QuestMateSubmit
    const submit = getByTestId('submit');
    await waitFor(() => {
      expect(submit.props.accessibilityState?.disabled).toBe(false);
    });

    fireEvent.press(submit);

    await waitFor(() => {
      expect(mMarkChallenge).toHaveBeenCalled();
      expect(mAddPoints).toHaveBeenCalledWith(100, expect.anything());
    });
  });
});
