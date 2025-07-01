import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";

interface StatCardProps {
  label: string;
  value: number | string;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value }) => (
  <Box className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-center justify-center">
    <Text className="text-3xl font-bold text-primary-600 dark:text-primary-400">
      {value}
    </Text>
    <Text className="text-xs text-gray-500 mt-1 text-center">{label}</Text>
  </Box>
);