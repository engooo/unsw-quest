import BadgePill from '@/components/Pill/BadgePill';
import { HStack } from '@/components/library/ui/hstack';
import { Text } from '@/components/library/ui/text';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';

const RewardRow: React.FC<{ badges?: string[]; points?: number }> = ({ badges, points }) => {
  if (!badges?.length && !points) return null;
  return (
    <HStack className="items-center gap-x-2 flex-wrap">
      {badges?.map((badge) => (
        <BadgePill key={badge} badge={badge} size="small" />
      ))}
      {points ? (
        <HStack key="points" className="items-center gap-x-1">
          <Ionicons name="star" size={12} color="#f59e0b" />
          <Text className="text-[11px] font-medium">{points} QP</Text>
        </HStack>
      ) : null}
    </HStack>
  );
};

export default RewardRow;
