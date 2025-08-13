// __tests__/QuestMate/QuestMateProfileCard.test.tsx
import React from 'react';
import { render } from '@testing-library/react-native';
import QuestMateProfileCard from '@/features/QuestMate/QuestMateProfileCard';
import { QuestMateProfile } from '@/types/QuestMateProfile';

jest.mock('@expo/vector-icons', () => ({
  Ionicons: () => null,
}));

let mockQuestAvatarProps: any = null;
jest.mock('@/components/QuestAvatar', () => {
  const React = require('react');
  const { Text } = require('react-native');
  const QuestAvatar = (props: any) => {
    mockQuestAvatarProps = props; // allowed since name starts with "mock"
    return <Text testID="quest-avatar">[avatar]</Text>;
  };
  return QuestAvatar;
});

describe('QuestMateProfileCard', () => {
  beforeEach(() => {
    mockQuestAvatarProps = null;
    jest.clearAllMocks();
  });

  it('renders loading state when mateData is not provided', () => {
    const { getByText, queryByTestId } = render(<QuestMateProfileCard />);

    expect(getByText('Loading your QuestMate...')).toBeTruthy();
    expect(queryByTestId('quest-avatar')).toBeNull();
  });

  it('renders avatar, name, and college when mateData is provided', () => {
    const mateData: QuestMateProfile = {
      id: 'id1',
      name: 'Clancy',
      college: 'Goldstein College',
      avatarUrl: 'https://example.com/a.png',
    } as any;

    const { getByText, getByTestId } = render(<QuestMateProfileCard mateData={mateData} />);

    expect(getByText('Clancy')).toBeTruthy();
    expect(getByText('Goldstein College')).toBeTruthy();

    expect(getByTestId('quest-avatar')).toBeTruthy();
    expect(mockQuestAvatarProps).toMatchObject({
      size: 'xl',
      username: 'Clancy',
      avatarUrl: 'https://example.com/a.png',
    });
  });

  it('uses fallbacks for avatar props when name/avatarUrl missing', () => {
    const mateData = {
      id: 'id2',
      name: undefined,
      college: 'Baxter',
      avatarUrl: undefined,
    } as any;

    const { getByText, getByTestId } = render(<QuestMateProfileCard mateData={mateData} />);

    expect(getByText('Baxter')).toBeTruthy();
    expect(getByTestId('quest-avatar')).toBeTruthy();

    expect(mockQuestAvatarProps).toMatchObject({
      username: 'Loading name...',
      avatarUrl: 'Loading avatar...',
      size: 'xl',
    });
  });
});
