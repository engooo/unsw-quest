import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';

const RewardCard: React.FC<{ icon: React.ReactNode; name: string }> = ({ icon, name }) => (
  <Box className="flex-1 bg-white rounded-2xl p-2 shadow-sm flex-row items-center justify-center">
    {icon}
    <Text className="text-sm text-typography-700 ml-4">{name}</Text>
  </Box>
);

export default RewardCard;
