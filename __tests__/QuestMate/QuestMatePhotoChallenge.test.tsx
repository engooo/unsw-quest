import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import QuestMatePhotoChallenge from '@/features/QuestMate/QuestMatePhotoChallenge';

const mockShowError = jest.fn();
const mockUpload = jest.fn();
const mockRequestPerm = jest.fn();
const mockLaunchCamera = jest.fn();
const mockLaunchLibrary = jest.fn();
let mockIsDevice = false; // toggled per test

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

jest.mock('@/hooks/useAlerts', () => ({
  useAlerts: () => ({ showError: mockShowError }),
}));

jest.mock('@/services/questMateService', () => ({
  uploadQuestmatePhoto: (...args: any[]) => mockUpload(...args),
}));

jest.mock('expo-device', () => ({
  get isDevice() {
    return mockIsDevice;
  },
}));

jest.mock('expo-image-picker', () => ({
  requestCameraPermissionsAsync: (...args: any[]) => mockRequestPerm(...args),
  launchCameraAsync: (...args: any[]) => mockLaunchCamera(...args),
  launchImageLibraryAsync: (...args: any[]) => mockLaunchLibrary(...args),
}));

const clickTakePhoto = (utils: ReturnType<typeof render>) => {
  // Either the big card or the white button contains "Take Photo"
  fireEvent.press(utils.getByText('Take Photo'));
};

describe('QuestMatePhotoChallenge', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockIsDevice = false; // default to “not a real device” so gallery path is used
  });

  it('shows initial UI when no photo taken', () => {
    const onSubmit = jest.fn();
    const { getByText } = render(<QuestMatePhotoChallenge onPhotoSubmission={onSubmit} />);

    expect(getByText('Photo Challenge')).toBeTruthy();
    expect(getByText('Take a photo together with')).toBeTruthy();
    expect(getByText('Clancy the Lion!')).toBeTruthy();
    expect(getByText('Take Photo')).toBeTruthy();
  });

  it('shows error when camera permission is denied', async () => {
    mockRequestPerm.mockResolvedValue({ granted: false });

    const onSubmit = jest.fn();
    const utils = render(<QuestMatePhotoChallenge onPhotoSubmission={onSubmit} />);

    clickTakePhoto(utils);

    await waitFor(() => {
      expect(mockShowError).toHaveBeenCalledWith('Permission to access camera is required!');
    });

    expect(mockLaunchLibrary).not.toHaveBeenCalled();
    expect(mockLaunchCamera).not.toHaveBeenCalled();
    expect(mockUpload).not.toHaveBeenCalled();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('picks from gallery when not a real device (isDevice=false)', async () => {
    mockIsDevice = false; // gallery path
    mockRequestPerm.mockResolvedValue({ granted: true });
    mockLaunchLibrary.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file://local.jpg' }],
    });
    mockUpload.mockResolvedValue('https://cdn.example.com/photo.jpg');

    const onSubmit = jest.fn();
    const utils = render(<QuestMatePhotoChallenge onPhotoSubmission={onSubmit} />);

    clickTakePhoto(utils);

    await waitFor(() => {
      expect(mockRequestPerm).toHaveBeenCalled();
      expect(mockLaunchLibrary).toHaveBeenCalled();
      expect(mockUpload).toHaveBeenCalledWith('file://local.jpg');
      expect(onSubmit).toHaveBeenCalledWith('https://cdn.example.com/photo.jpg');
    });

    // success panel appears
    expect(utils.getByText('Perfect partnership shot!')).toBeTruthy();
    expect(utils.getByText('🦁 Clancy approves of this teamwork!')).toBeTruthy();
  });

  it('launches camera when is a real device', async () => {
    mockIsDevice = true; // camera path
    mockRequestPerm.mockResolvedValue({ granted: true });
    mockLaunchCamera.mockResolvedValue({
      canceled: false,
      assets: [{ uri: 'file://camera.jpg' }],
    });
    mockUpload.mockResolvedValue('https://cdn.example.com/cam.jpg');

    const onSubmit = jest.fn();
    const utils = render(<QuestMatePhotoChallenge onPhotoSubmission={onSubmit} />);

    clickTakePhoto(utils);

    await waitFor(() => {
      expect(mockLaunchCamera).toHaveBeenCalled();
      expect(mockUpload).toHaveBeenCalledWith('file://camera.jpg');
      expect(onSubmit).toHaveBeenCalledWith('https://cdn.example.com/cam.jpg');
    });
  });

  it('does nothing (no upload/submit) when user cancels picker', async () => {
    mockRequestPerm.mockResolvedValue({ granted: true });
    mockLaunchLibrary.mockResolvedValue({ canceled: true });

    const onSubmit = jest.fn();
    const utils = render(<QuestMatePhotoChallenge onPhotoSubmission={onSubmit} />);

    clickTakePhoto(utils);

    await waitFor(() => {
      expect(mockUpload).not.toHaveBeenCalled();
      expect(onSubmit).not.toHaveBeenCalled();
    });

    // still on initial UI
    expect(utils.getByText('Take Photo')).toBeTruthy();
    expect(utils.getByText('Take a photo together with')).toBeTruthy();
  });

  it('renders preview immediately when props indicate a taken photo', () => {
    const onSubmit = jest.fn();
    const { getByText, queryByText } = render(
      <QuestMatePhotoChallenge
        onPhotoSubmission={onSubmit}
        takenPhoto={true}
        photoUri="https://init/photo.png"
      />,
    );

    expect(getByText('Perfect partnership shot!')).toBeTruthy();
    expect(queryByText('Take Photo')).toBeNull();
  });
});
