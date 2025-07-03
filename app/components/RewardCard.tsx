import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";


const RewardCard: React.FC<{ icon: React.ReactNode; name: string }> = ({ 
  icon, 
  name
}) => (
  <Box className="flex-1 h-32 bg-white rounded-2xl p-4 shadow-sm flex-row items-center justify-center">
    {icon}
    <Text className="text-sm text-typography-700 ml-4">{name}</Text>
  </Box>
);

export default RewardCard;