import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react-native';
import QuestMateHeader from '@/features/QuestMate/QuestMateHeader';
import { router } from 'expo-router';

jest.mock('expo-router', () => ({
  router: { back: jest.fn() },
}));

describe('QuestMateHeader', () => {
  it('renders the title and subtitle', () => {
    const { getByText } = render(<QuestMateHeader />);

    expect(getByText('QuestMate')).toBeTruthy();
    expect(getByText(/Meet today/i)).toBeTruthy();
  });

  it('goes back on press', () => {
    render(<QuestMateHeader />);

    const back = screen.getByLabelText('Go back');
    fireEvent.press(back);
    expect(router.back).toHaveBeenCalled();
  });
});
