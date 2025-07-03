import TagPill from "@/app/components/TagPill";
import { HStack } from "@/components/ui/hstack";
import { Pressable } from "@/components/ui/pressable";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Ionicons } from "@expo/vector-icons";
import { Timestamp } from "firebase/firestore";
import React from "react";
import RewardRow from "./RewardRow";

interface QuestTaskCardProps {
  title: string;
  dueDate: Timestamp;
  tags?: string[];
  onComplete?: () => void;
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
  onComplete,
  taskButton,
  badges,
  points,
  active = true,
  children,
}) => {
    const containerOpacityClass = active ? "" : "opacity-40";
    if (!dueDate) { // TODO: Temp fix for missing / invalid tasks
        return null;
    }
    return (
        <HStack className={`bg-white rounded-2xl p-4 shadow-sm items-center justify-between w-full ${containerOpacityClass}`}>
            <VStack className="gap-y-2 flex-shrink">
                <Text className="font-semibold">{title}</Text>
                <Text className="text-xs text-gray-500">Due {dueDate?.toDate()?.toDateString()}</Text>
                {tags.length ? (
                    <HStack className="gap-x-1 flex-wrap">
                        {tags.map((t) => (
                            <TagPill key={t} label={t} />
                        ))}
                    </HStack>
                ) : null}
                <RewardRow badges={badges} points={points} />
            </VStack>

            
            <VStack className="ml-4">
              <Pressable
                  accessibilityLabel="Mark complete"
                  className="p-2 self-center"
                  onPress={active ? onComplete : undefined}
                  disabled={!active}
              >
                  {taskButton ? (
                      taskButton
                  ) : (<Ionicons name={"checkmark"} size={28} color="black" />)}
              </Pressable>
                {children}
            </VStack>
        </HStack>
    );
};

export default QuestTaskCard;
