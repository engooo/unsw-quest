import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';
import { TagColors } from '@/constants/Colors';
import { Tag } from '@/types/Tag';

interface QuestTagProps {
  label: Tag;
}

const TagPill: React.FC<QuestTagProps> = ({ label }) => (
  <Box className={`rounded-full px-2 py-1 ${TagColors[label] || 'bg-gray-200'}`}>
    <Text className="text-[10px] font-medium">{label}</Text>
  </Box>
);

export default TagPill;
