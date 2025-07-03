import { Reward } from "@/types/Reward";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";


const RewardCard: React.FC<Reward> = ({ 
  icon, 
  value
}) => (
  <Box className="flex-1 h-32 bg-white rounded-2xl p-4 shadow-sm items-center justify-center">
    <Text className="text-3xl font-bold text-primary-600 dark:text-primary-400">
      {icon}
    </Text>
    <Text className="text-sm text-typography-700 mt-1 text-center">{value}</Text>
  </Box>
);

export default RewardCard;