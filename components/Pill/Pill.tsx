import { Box } from '@/components/library/ui/box';
import { HStack } from '@/components/library/ui/hstack';
import { Icon } from '@/components/library/ui/icon';
import { Text } from '@/components/library/ui/text';
import {
  AwardIcon,
  BadgeIcon,
  CalendarCheckIcon,
  CalendarPlusIcon,
  CompassIcon,
  CrownIcon,
  FlagIcon,
  FootprintsIcon,
  GraduationCapIcon,
  HandHeartIcon,
  HandIcon,
  HeartIcon,
  LightbulbIcon,
  LinkIcon,
  MedalIcon,
  MoonIcon,
  PuzzleIcon,
  SearchIcon,
  StarIcon,
  SunriseIcon,
  TrendingUpIcon,
  TrophyIcon,
  Users2Icon,
  UsersIcon,
  ZapIcon,
} from 'lucide-react-native';
import React from 'react';

interface TagConfig {
  color: string;
  backgroundColor: string;
}

interface BadgeConfig {
  icon: string;
  color: string;
}

interface PillProps {
  label: string;
  type: 'tag' | 'badge';
  size?: 'small' | 'medium' | 'large';
  tagConfigs?: Record<string, TagConfig>[];
  badgeConfig?: Record<string, BadgeConfig>;
}

const Pill: React.FC<PillProps> = ({
  label,
  type,
  size = 'medium',
  tagConfigs = [],
  badgeConfig,
}) => {
  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          textClass: 'text-[10px]',
          paddingClass: 'px-2 py-1',
          iconSize: 'xs' as const,
        };
      case 'large':
        return {
          textClass: 'text-sm',
          paddingClass: 'px-4 py-2',
          iconSize: 'lg' as const,
        };
      default: // medium
        return {
          textClass: 'text-xs',
          paddingClass: 'px-3 py-1',
          iconSize: 'md' as const,
        };
    }
  };

  const sizeStyles = getSizeStyles();

  if (type === 'badge') {
    const getBadgeConfig = () => {
      if (badgeConfig && badgeConfig[label]) {
        return badgeConfig[label];
      }

      return null;
    };

    const config = getBadgeConfig();

    // Don't render if badge config doesn't exist
    if (!config) {
      return null;
    }

    const getIconComponent = (iconName: string) => {
      switch (iconName) {
        case 'footprints':
          return FootprintsIcon;
        case 'crown':
          return CrownIcon;
        case 'trending-up':
          return TrendingUpIcon;
        case 'trophy':
          return TrophyIcon;
        case 'award':
          return AwardIcon;
        case 'star':
          return StarIcon;
        case 'users':
          return UsersIcon;
        case 'users-2':
          return Users2Icon;
        case 'lightbulb':
          return LightbulbIcon;
        case 'flag':
          return FlagIcon;
        case 'link':
          return LinkIcon;
        case 'graduation-cap':
          return GraduationCapIcon;
        case 'search':
          return SearchIcon;
        case 'zap':
          return ZapIcon;
        case 'puzzle':
          return PuzzleIcon;
        case 'compass':
          return CompassIcon;
        case 'sunrise':
          return SunriseIcon;
        case 'moon':
          return MoonIcon;
        case 'calendar-check':
          return CalendarCheckIcon;
        case 'calendar-plus':
          return CalendarPlusIcon;
        case 'hand-helping':
          return HandIcon;
        case 'hand-heart':
          return HandHeartIcon;
        case 'heart':
          return HeartIcon;
        case 'medal':
          return MedalIcon;
        default:
          return BadgeIcon;
      }
    };

    const IconComponent = getIconComponent(config.icon);

    return (
      <Box
        className={`rounded-full border ${sizeStyles.paddingClass}`}
        style={{
          backgroundColor: config.color + '20',
          borderColor: config.color,
        }}
      >
        <HStack className="items-center gap-1">
          <Icon as={IconComponent} size={sizeStyles.iconSize} style={{ color: config.color }} />
          <Text className={`${sizeStyles.textClass} font-medium`} style={{ color: config.color }}>
            {label}
          </Text>
        </HStack>
      </Box>
    );
  } else {
    const getTagStyle = () => {
      for (const config of tagConfigs) {
        if (config[label]) {
          return {
            backgroundColor: config[label].backgroundColor,
            borderColor: config[label].color,
            color: config[label].color,
          };
        }
      }

      return null;
    };

    const tagStyle = getTagStyle();

    // Don't render if tag config doesn't exist
    if (!tagStyle) {
      return null;
    }

    return (
      <Box
        className={`rounded-full border ${sizeStyles.paddingClass}`}
        style={{
          backgroundColor: tagStyle.backgroundColor,
          borderColor: tagStyle.borderColor,
        }}
      >
        <Text className={`${sizeStyles.textClass} font-medium`} style={{ color: tagStyle.color }}>
          {label}
        </Text>
      </Box>
    );
  }
};

export default Pill;
