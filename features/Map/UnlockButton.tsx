import { Text } from '@/components/library/ui/text';
import { TouchableOpacity, View } from 'react-native';
import LocationData from '@/constants/LocationData';

interface UnlockButtonProps {
  currentBuilding: LocationData | null;
  handleUnlockBuilding: () => void;
}

const UnlockButton = ({ currentBuilding, handleUnlockBuilding }: UnlockButtonProps) => {
  return (
    <View className="absolute bottom-20 left-4 right-4">
      <TouchableOpacity
        onPress={handleUnlockBuilding}
        className="bg-blue-500 px-6 py-3 rounded-lg shadow-lg"
      >
        <Text className="text-white text-center font-bold text-lg">
          🔓 Unlock {currentBuilding?.name}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default UnlockButton;
