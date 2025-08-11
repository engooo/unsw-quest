import React from 'react';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalCloseButton,
  ModalHeader,
  ModalFooter,
  ModalBody,
} from '@/components/library/ui/modal';
import { Text } from '@/components/library/ui/text';
import { Image } from '@/components/library/ui/image';
import { Box } from '@/components/library/ui/box';
import { VStack } from '@/components/library/ui/vstack';

interface BuildingInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  name: string;
  description?: string;
  faculty?: string | null;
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
      <ModalContent className="max-w-2xl relative">
        <ModalHeader className="pb-0 relative">
          <Text size="xl" bold>
            {name}
          </Text>
          <ModalCloseButton className="absolute top-4 right-4" />
        </ModalHeader>

        <ModalBody>
          <VStack space="md">
            <Box>
              <Image
                source={image}
                alt={`${name} image`}
                className="w-full h-[200px] rounded-xl mb-3"
              />
            </Box>
            <Box>
              {faculty && (
                <Text size="md">
                  <Text bold>Faculty: </Text>
                  {faculty}
                </Text>
              )}
              <Text size="md">
                <Text bold>Description: </Text>
                {description}
              </Text>
            </Box>
          </VStack>
        </ModalBody>

        <ModalFooter />
      </ModalContent>
    </Modal>
  );
};

export default BuildingInfoModal;
