import { Heading } from '@/components/library/ui/heading';
import { Text } from '@/components/library/ui/text';
import { Modal, TouchableOpacity, View } from 'react-native';

interface InfoModalProps {
  showInfoModal: boolean;
  setShowInfoModal: (show: boolean) => void;
}

const InfoModal = ({ showInfoModal, setShowInfoModal }: InfoModalProps) => {
  return (
    <Modal
      visible={showInfoModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowInfoModal(false)}
    >
      <View className="flex-1 bg-black/50 justify-center items-center px-4">
        <View className="bg-white rounded-2xl p-6 w-full max-w-sm">
          <View className="flex-row items-center justify-between mb-4">
            <Heading className="text-xl font-bold text-gray-800">How it works</Heading>
            <TouchableOpacity
              onPress={() => setShowInfoModal(false)}
              className="w-8 h-8 items-center justify-center"
            >
              <Text className="text-2xl text-gray-500">×</Text>
            </TouchableOpacity>
          </View>
          <Text className="text-gray-600 text-base leading-6 mb-4">
            📍 Your location is tracked automatically as you move around campus.
          </Text>
          <Text className="text-gray-600 text-base leading-6 mb-4">
            🏢 When you&apos;re inside a building, an &quot;Unlock&quot; button will appear. Tap it
            to discover new places and earn rewards!
          </Text>
          <TouchableOpacity
            onPress={() => setShowInfoModal(false)}
            className="bg-blue-500 rounded-lg py-3 px-6 items-center"
          >
            <Text className="text-white font-semibold">Got it!</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default InfoModal;
