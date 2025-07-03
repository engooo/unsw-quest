import { Box } from "@/components/ui/box";
import { HStack } from "@/components/ui/hstack";
import { Text } from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import React from "react";

const RewardRow: React.FC<{ badges?: string[]; points?: number }> = ({
  badges,
  points,
}) => {
  if (!badges?.length && !points) return null;
  return (
    <HStack className="items-center gap-x-2 flex-wrap">
      {badges?.map((b) => (
        <Box
          key={b}
          className="rounded-full bg-amber-100 px-2 py-0.5 border border-amber-300"
        >
          <Text className="text-[10px] font-medium text-amber-800">{b}</Text>
        </Box>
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