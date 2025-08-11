import React from 'react';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from '@/components/library/ui/modal';
import { Text } from '@/components/library/ui/text';
import { Button, ButtonText } from '@/components/library/ui/button';

type ConfirmLogoutModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

export default function LogoutModal({ isOpen, onClose, onConfirm }: ConfirmLogoutModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalBackdrop />
      <ModalContent>
        <ModalHeader>
          <Text className="text-lg font-bold">Confirm Logout</Text>
        </ModalHeader>
        <ModalBody>
          <Text className="text-base">Are you sure you want to log out?</Text>
        </ModalBody>
        <ModalFooter className="flex-row justify-end space-x-2">
          <Button variant="outline" action="secondary" onPress={onClose}>
            <ButtonText>Cancel</ButtonText>
          </Button>
          <Button variant="solid" action="negative" onPress={onConfirm}>
            <ButtonText>Logout</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
