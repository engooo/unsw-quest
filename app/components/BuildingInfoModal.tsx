import React from 'react';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalCloseButton,
  ModalHeader,
  ModalFooter,
  ModalBody,
} from "@/components/ui/modal"
import { Text } from '@/components/ui/text';
import { Image } from "@/components/ui/image"
import { Box } from "@/components/ui/box"

interface BuildingInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  description?: string;
  faculty?: string;
  image: any;
}

const BuildingInfoModal: React.FC<BuildingInfoModalProps> = ({
  isOpen,
  onClose,
  name,
  description = 'No description available.',
  faculty = 'N/A',
  image,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalBackdrop />
      <ModalContent>
        <ModalHeader>
          <Text size="lg" bold>
            {name}
          </Text>
          <ModalCloseButton />
        </ModalHeader>

        <ModalBody>
            <Box>
                <Image
                source={image}
                alt={`${name} image`}
                style={{
                    width: 100,
                    height: 150,
                    borderRadius: 8,
                    marginBottom: 12,
                }}
                />
            </Box>
        </ModalBody>

        <ModalFooter />
      </ModalContent>
    </Modal>
  );
};

export default BuildingInfoModal;