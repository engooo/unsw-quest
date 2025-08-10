import React, { ReactNode, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Button, ButtonText } from '@/components/library/ui/button';
import { updateUserAvatar } from '@/services/userService';
import { useAlerts } from '@/hooks/useAlerts';

interface UploadAvatarButtonProps {
  /**
   * Function to receive the avatar URL after upload.
   */
  setAvatarUrl?: (url: string) => void;

  /**
   * Text to display when not uploading.
   * If you pass `children`, this is ignored.
   * @default "Upload Avatar"
   */
  label?: string;
  /**
   * Override the loading indicator shown when uploading.
   */
  uploadingIndicator?: ReactNode;
  /**
   * Any custom content to render inside the button when not uploading.
   * If provided, `label` is ignored.
   */
  children?: ReactNode;
  /**
   * Additional className for the ButtonText wrapper.
   * @default "text-black ml-2"
   */
  textClassName?: string;

  /**
   * Additional className for the button.
   * @default "bg-blue-200 rounded-md px-4 py-2"
   */
  className?: string;

  /**
   * Added functionality to ensure the avatar renders in upon an edit instantly.
   */
  onUploadComplete?: () => void;

  /**
   * Added functionality to ensure the avatar only gets updated when editing in Account page when user hits save.
   * @default false
   */
  deferCommit?: boolean;

  /**
   * Callback to pass the selected image blob/uri back when deferCommit is true
   */
  onAvatarSelected?: (uri: string, blob: Blob) => void;
}

const UploadAvatarButton: React.FC<UploadAvatarButtonProps> = ({
  setAvatarUrl,
  label = 'Upload Avatar',
  uploadingIndicator,
  children,
  className = 'bg-blue-200 rounded-md px-4 py-2',
  textClassName = 'text-black ml-2',
  onUploadComplete,
  deferCommit = false,
  onAvatarSelected,
  ...buttonProps
}) => {
  const [uploading, setUploading] = useState(false);

  const { showError } = useAlerts();

  const handlePickAndUpload = async () => {
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        showError('Permission denied. Please allow access to your camera roll.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const uri = result.assets[0].uri;
      setUploading(true);

      const resp = await fetch(uri);
      const blob = await resp.blob();

      // For account page, we only want to change avatar if user saves changes
      // in editing modal (EditProfileButton)
      if (deferCommit && onAvatarSelected) {
        onAvatarSelected(uri, blob);
      } else {
        const url = await updateUserAvatar(blob);
        if (setAvatarUrl) setAvatarUrl(url);
        onUploadComplete?.();
      }
    } catch (err) {
      console.error(err);
      showError('Failed to upload avatar.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Button
      onPress={handlePickAndUpload}
      disabled={uploading}
      className={className}
      {...buttonProps}
    >
      {uploading
        ? (uploadingIndicator ?? <ActivityIndicator color="#fff" />)
        : (children ?? <ButtonText className={textClassName}>{label}</ButtonText>)}
    </Button>
  );
};

export default UploadAvatarButton;
