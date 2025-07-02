import TagPill from "@/app/components/TagPill";
import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import RewardRow from "./RewardRow";

interface QuestTaskCardProps {
  title: string;
  dueDate: string;
  tags?: string[];
  onComplete?: () => void;
  completeIconName?: keyof typeof Ionicons.glyphMap;
  rewardBadges?: string[];
  rewardPoints?: number;
  active?: boolean;
}

const QuestTaskCard: React.FC<QuestTaskCardProps> = ({
  title,
  dueDate,
  tags = [],
  onComplete,
  completeIconName = "checkmark",
  rewardBadges,
  rewardPoints,
  active = true,
}) => {
    const containerOpacityClass = active ? "" : "opacity-40";
    return (
        <HStack className={`bg-white rounded-2xl p-4 shadow-sm items-center justify-between w-full ${containerOpacityClass}`}>
            <VStack className="gap-y-2 flex-shrink">
                <Text className="font-semibold">{title}</Text>
                <Text className="text-xs text-gray-500">Due {dueDate}</Text>
                {tags.length ? (
                    <HStack className="gap-x-1 flex-wrap">
                        {tags.map((t) => (
                            <TagPill key={t} label={t} />
                        ))}
                    </HStack>
                ) : null}
                <RewardRow badges={rewardBadges} points={rewardPoints} />
            </VStack>

            <Pressable
                accessibilityLabel="Mark complete"
                className="p-2 self-center"
                onPress={active ? onComplete : undefined}
                disabled={!active}
            >
                <Ionicons name={completeIconName} size={28} color="black" />
            </Pressable>
        </HStack>
    );
};

export default QuestTaskCard;
