import TagPill from '@/components/Pill/TagPill';
import { HStack } from '@/components/library/ui/hstack';
import { Pressable } from '@/components/library/ui/pressable';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { formatSimpleDate } from '@/utils/dateUtils';
import { Timestamp } from 'firebase/firestore';
import React from 'react';
import RewardRow from './RewardRow';

interface QuestTaskCardProps {
  title: string;
  dueDate: Timestamp;
  tags?: string[];
  onPress?: () => void;
  taskButton?: React.ReactElement;
  badges?: string[];
  points?: number;
  active?: boolean;
  children?: React.ReactNode;
}

const QuestTaskCard: React.FC<QuestTaskCardProps> = ({
  title,
  dueDate,
  tags = [],
  onPress,
  taskButton,
  badges,
  points,
  active = true,
  children,
}) => {
  const containerOpacityClass = active ? '' : 'opacity-40';
  if (!dueDate) {
    // TODO: Temp fix for missing / invalid tasks
    return null;
  }
  return (
    <Pressable onPress={onPress} disabled={!onPress}>
      <HStack
        className={`bg-white rounded-2xl p-4 shadow-sm items-center justify-between w-full ${containerOpacityClass}`}
      >
        <VStack className="gap-y-2 flex-shrink">
          <Text className="font-semibold">{title}</Text>
          <Text className="text-xs text-gray-500">Due {formatSimpleDate(dueDate.toDate())}</Text>
          {tags.length ? (
            <HStack className="gap-x-1 flex-wrap">
              {tags.map((t) => (
                <TagPill key={t} label={t} />
              ))}
            </HStack>
          ) : null}
          <RewardRow badges={badges} points={points} />
        </VStack>

        <HStack className="ml-4 gap-x-2 items-center">
          {taskButton && taskButton}
          {children}
        </HStack>
      </HStack>
    </Pressable>
  );
};

export default QuestTaskCard;
