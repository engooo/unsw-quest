import React, { useState } from 'react';
import { Image, ImageSourcePropType } from 'react-native';
import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { Pressable } from '@/components/library/ui/pressable';

import {
  Modal,
  ModalBackdrop,
  ModalContent,
  ModalCloseButton,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from '@/components/library/ui/modal';

interface GameCardProps {
  title: string;
  description: string;
  qp: number;
  image: ImageSourcePropType;
  onPress?: () => void;
  instructions: string;
}

const GameCard: React.FC<GameCardProps> = ({
  title,
  description,
  qp,
  image,
  onPress,
  instructions,
}) => {
  const [showModal, setShowModal] = useState(false);

  return (
    <Box className="bg-white rounded-2xl shadow-md overflow-hidden w-full">
      <Box className="w-full aspect-[16/9]">
        <Image source={image} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
      </Box>

      <Box className="p-4">
        <HStack className="justify-between items-start mb-1">
          <Text className="text-lg font-bold">{title}</Text>
          <Text className="text-sm font-medium text-primary-500">+{qp} QP</Text>
        </HStack>
        <Text className="text-sm text-gray-600 mb-3">{description}</Text>

        <HStack className="gap-3">
          <Pressable className="bg-black px-4 py-2 rounded-full" onPress={onPress}>
            <Text className="text-white text-sm font-semibold">Play</Text>
          </Pressable>

          <Pressable
            className="border border-gray-400 px-4 py-2 rounded-full"
            onPress={() => setShowModal(true)}
          >
            <Text className="text-sm text-gray-800">Instructions</Text>
          </Pressable>
        </HStack>
      </Box>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)}>
        <ModalBackdrop />
        <ModalContent>
          <ModalHeader>
            <Text className="text-lg font-bold">{title} Instructions</Text>
            <ModalCloseButton />
          </ModalHeader>
          <ModalBody>
            <Text className="text-sm text-gray-700">{instructions}</Text>
          </ModalBody>
          <ModalFooter>
            <Pressable
              className="mt-2 px-4 py-2 bg-black rounded-full"
              onPress={() => setShowModal(false)}
            >
              <Text className="text-white text-sm">Close</Text>
            </Pressable>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default GameCard;
