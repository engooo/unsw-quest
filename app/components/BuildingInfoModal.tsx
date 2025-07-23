import React from 'react';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalCloseButton,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@/components/ui/modal"
import { Text } from '@/components/ui/text';

interface BuildingInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  description?: string;
  faculty?: string;
}

const BuildingInfoModal: React.FC<BuildingInfoModalProps> = ({
  isOpen,
  onClose,
  name,
  description = 'No description available.',
  faculty = 'N/A',
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalContent>
        <ModalHeader>{name}</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <Text>{description}</Text>
          <Text mt="$2">
            <Text bold>Faculty: </Text>
            {faculty}
          </Text>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default BuildingInfoModal;