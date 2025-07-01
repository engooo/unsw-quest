import { Text } from "@/components/ui/text";
import { Pressable } from "react-native";

interface StatCardProps {
  label: string;
  value: number | string;
  onPress?: () => void;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, onPress }) => (
  <Pressable
    className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-center justify-center"
    onPress={onPress}
  >
    <Text className="text-3xl font-bold text-primary-600 dark:text-primary-400">
      {value}
    </Text>
    <Text className="text-xs text-gray-500 mt-1 text-center">{label}</Text>
  </Pressable>
);

export default StatCard;