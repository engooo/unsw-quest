import { Text } from "@/components/ui/text";
import { View } from "react-native";

interface ProgressBarProps {
  visited: string[];
  buildingData: { name: string }[];
}

const ProgressBar = ({ visited, buildingData }: ProgressBarProps) => {
  return (
    <View className="absolute top-4 left-4 right-4">
      <View className="bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-lg">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-sm text-gray-700 font-semibold">
            Exploration Progress
          </Text>
          <Text className="text-sm text-gray-600 font-medium">
            {visited.length}/{buildingData.length}
          </Text>
        </View>
        <View className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <View
            className="h-full bg-blue-500 rounded-full transition-all duration-300"
            style={{
              width: `${buildingData.length > 0 ? (visited.length / buildingData.length) * 100 : 0}%`
            }}
          />
        </View>
      </View>
    </View>
  );
}

export default ProgressBar;