import { Pressable } from '@/components/library/ui/pressable';
import { Text } from '@/components/library/ui/text';

export interface QuickAccessItem {
  label: string;
  description: string;
  icon: React.ReactNode;
  /** Route name or path of the file inside app/(tabs) */
  route: string;
}

export type QuickCardProps = Omit<QuickAccessItem, 'route'> & { onPress: () => void };

const QuickAccessCard: React.FC<QuickCardProps> = ({ label, description, icon, onPress }) => (
  <Pressable
    className="flex-1 bg-gray-50 rounded-2xl p-4 items-center justify-center shadow-sm"
    onPress={onPress}
  >
    {icon}
    <Text className="mt-2 font-semibold text-sm text-center dark:text-gray-100">{label}</Text>
    <Text className="text-xs text-gray-500 text-center mt-1">{description}</Text>
  </Pressable>
);

export default QuickAccessCard;
