import React, { useEffect, useState } from 'react';
import { Text } from '@/components/ui/text';
import { CloseIcon, Icon, ChevronDownIcon } from '@/components/ui/icon';
import { SquarePen } from 'lucide-react-native';
import { Heading } from '@/components/ui/heading';
import { VStack } from '@/components/ui/vstack';
import { Button, ButtonText, ButtonIcon } from '@/components/ui/button';
import { ActivityIndicator } from 'react-native';
import { Input, InputField } from '@/components/ui/input';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
} from '@/components/ui/modal';
import {
  Select,
  SelectTrigger,
  SelectInput,
  SelectIcon,
  SelectPortal,
  SelectBackdrop,
  SelectContent,
  SelectDragIndicator,
  SelectDragIndicatorWrapper,
  SelectItem,
} from '@/components/ui/select';
import { collegeList } from '@/constants/CollegeList';
import {
  getCurrentUserCollege,
  getCurrentUserName,
  setCurrentUserAvatarUrl,
  setCurrentUserCollege,
  setCurrentUserName,
  updateUserAvatar,
} from '@/services/userService';
import UploadAvatarButton from '@/app/components/UploadAvatarButton';
import { Image } from '@/components/ui/image';
import { AlertProvider } from '@/contexts/AlertContext';

type EditProfileButtonProps = {
  onSave: () => void;
};

const EditProfileButton: React.FC<EditProfileButtonProps> = ({ onSave }) => {
  const [showModal, setShowModal] = React.useState(false);
  const [newName, setNewName] = useState('');
  const [selectedCollege, setSelectedCollege] = useState('');
  const [pendingAvatar, setPendingAvatar] = useState<{ uri: string; blob: Blob } | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadCurrentUserData = async () => {
      try {
        setNewName(await getCurrentUserName());
        setSelectedCollege(await getCurrentUserCollege());
      } catch (error) {
        console.error('Failed to load user data:', error);
      }
    };
    if (showModal) loadCurrentUserData();
  }, [showModal]);

  const handleSave = async () => {
    try {
      setSaving(true);
      if (pendingAvatar) {
        const url = await updateUserAvatar(pendingAvatar.blob);
        await setCurrentUserAvatarUrl(url);
      }

      if (newName.trim()) await setCurrentUserName(newName);
      if (selectedCollege.trim()) await setCurrentUserCollege(selectedCollege);

      onSave?.();
      setShowModal(false);
      setPendingAvatar(null);
    } catch (error) {
      console.error('Failed to save user data:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      {/* Edit Button */}
      <Button
        className="rounded-md items-center"
        size="xs"
        variant="outline"
        onPress={() => {
          setShowModal(true);
        }}
      >
        <ButtonIcon as={SquarePen} size="sm" color="black" />
        <ButtonText size="md" className="text-black">
          Edit
        </ButtonText>
      </Button>

      {/* Editing Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
        }}
      >
        <AlertProvider>
          <ModalBackdrop />
          <ModalContent>
            <ModalHeader className="gap-2 items-start">
              <Heading className="text-typography-900">Edit Profile</Heading>
              <ModalCloseButton>
                <Icon as={CloseIcon} className="stroke-background-500" />
              </ModalCloseButton>
            </ModalHeader>

            <ModalBody className="mb-4 pt-4 pb-4">
              <VStack space="lg">
                {/* Change Avatar */}
                <UploadAvatarButton
                  label="Select New Avatar"
                  deferCommit
                  onUploadComplete={onSave}
                  onAvatarSelected={(uri, blob) => setPendingAvatar({ uri, blob })}
                />
                {/* Avatar Preview */}
                <VStack className="items-center">
                  {pendingAvatar && (
                    <Image
                      className="h-20 w-20 rounded-full"
                      source={{ uri: pendingAvatar.uri }}
                      alt="Avatar"
                    />
                  )}
                </VStack>

                {/* Change Name */}
                <VStack space="xs">
                  <Text className="font-bold">Change Name</Text>
                  <Input>
                    <InputField
                      type="text"
                      placeholder="New Name"
                      value={newName}
                      onChangeText={(text) => setNewName(text)}
                    />
                  </Input>
                </VStack>

                {/* Change College */}
                <VStack space="xs">
                  <Text className="font-bold">Change College</Text>
                  <Select
                    onValueChange={(value) => setSelectedCollege(value)}
                    selectedValue={selectedCollege}
                  >
                    <SelectTrigger>
                      <SelectInput placeholder="Select Option" className="flex-1" />
                      <SelectIcon as={ChevronDownIcon} />
                    </SelectTrigger>
                    <SelectPortal>
                      <SelectBackdrop />
                      <SelectContent>
                        <SelectDragIndicatorWrapper>
                          <SelectDragIndicator />
                        </SelectDragIndicatorWrapper>
                        <SelectItem
                          className="justify-center"
                          label="Select Option"
                          value="Select"
                          isDisabled={true}
                        />
                        {collegeList.map((college) => (
                          <SelectItem key={college} label={college} value={college} />
                        ))}
                      </SelectContent>
                    </SelectPortal>
                  </Select>
                </VStack>
              </VStack>
            </ModalBody>
            <ModalFooter>
              <Button
                variant="outline"
                action="secondary"
                onPress={() => setShowModal(false)}
                disabled={saving}
              >
                <ButtonText>Cancel</ButtonText>
              </Button>

              <Button
                onPress={handleSave}
                disabled={saving}
                className="min-w-[120px] flex-row items-center justify-center"
              >
                {saving ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <ButtonText>Save Changes</ButtonText>
                )}
              </Button>
            </ModalFooter>
          </ModalContent>
        </AlertProvider>
      </Modal>
    </>
  );
};

export default EditProfileButton;
