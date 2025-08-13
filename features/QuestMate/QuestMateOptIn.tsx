import React from 'react';
import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
} from '@/components/library/ui/modal';
import { Button, ButtonText } from '@/components/library/ui/button';
import { VStack } from '@/components/library/ui/vstack';
import { HStack } from '@/components/library/ui/hstack';
import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';
import { Heading } from '@/components/library/ui/heading';
import { Ionicons } from '@expo/vector-icons';

type QuestMateOptInProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const QuestMateOptIn = ({ isOpen, onClose, onConfirm }: QuestMateOptInProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalBackdrop />
      <ModalContent className="max-w-full w-[90%] rounded-lg">
        <ModalHeader className="flex-row justify-between items-center bg-purple-600 rounded-t-lg p-4">
          <HStack className="items-center gap-2">
            <Ionicons name="calendar-outline" size={20} color="white" />
            <Heading className="text-white text-lg">Join This Week?</Heading>
          </HStack>
          <ModalCloseButton />
        </ModalHeader>

        <ModalBody className="p-5">
          <VStack className="gap-4">
            <Text className="text-base text-center">
              Would you like to participate in QuestMate this week?
            </Text>
            <Box className="bg-purple-50 border border-purple-200 rounded-md p-4">
              <Text className="text-sm text-purple-800 text-center">
                You’ll be matched with another student for a social challenge.
              </Text>
            </Box>
          </VStack>
        </ModalBody>

        <ModalFooter className="flex-row justify-between gap-3 bg-gray-100 px-5 py-3 border-t border-gray-200">
          <Button variant="outline" onPress={onClose}>
            <ButtonText>No, thanks</ButtonText>
          </Button>
          <Button onPress={onConfirm}>
            <ButtonText>Yes, count me in</ButtonText>
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default QuestMateOptIn;
