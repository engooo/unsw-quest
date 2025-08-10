import { Text } from '@/components/library/ui/text';
import { View } from 'react-native';

interface ExplorePromptProps {
  isAllUnlocked?: boolean;
}

const ExplorePrompt = ({ isAllUnlocked = false }: ExplorePromptProps) => {
  return (
    <View className="absolute bottom-20 left-4 right-4">
      <View className="bg-gray-800 px-6 py-3 rounded-lg shadow-lg opacity-90">
        <Text className="text-gray-200 text-center font-bold text-lg">
          {isAllUnlocked ? '🎉 All locations discovered!' : '🔒 Move around to discover locations!'}
        </Text>
      </View>
    </View>
  );
};

export default ExplorePrompt;
