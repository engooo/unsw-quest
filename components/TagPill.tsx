import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';
import { useThemeScheme } from '@/hooks/useThemeScheme';

interface QuestTagProps {
  label: string;
}

const TagPill: React.FC<QuestTagProps> = ({ label }) => {
  const { colors } = useThemeScheme();

  // Use scheme colors for better integration
  const getTagStyle = () => {
    switch (label) {
      case 'Quest Challenge':
        return {
          backgroundColor: colors.accent + '40', // Add transparency
          borderColor: colors.accent,
        };
      case 'O-Week':
        return {
          backgroundColor: colors.secondary,
          borderColor: colors.primary,
        };
      default:
        return {
          backgroundColor: colors.secondary,
          borderColor: colors.primary,
        };
    }
  };

  return (
    <Box className="rounded-full px-2 py-1 border" style={getTagStyle()}>
      <Text className="text-[10px] font-medium" style={{ color: colors.text }}>
        {label}
      </Text>
    </Box>
  );
};

export default TagPill;
