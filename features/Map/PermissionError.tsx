import { Text } from '@/components/library/ui/text';
import { View } from 'react-native';

const PermissionError = () => {
  return (
    <View className="bg-orange-100 border-l-4 border-orange-500 py-4 rounded-r-lg">
      <Text className="text-orange-800 font-medium text-center">
        📍 Please allow location permission and refresh the app
      </Text>
    </View>
  );
};

export default PermissionError;
