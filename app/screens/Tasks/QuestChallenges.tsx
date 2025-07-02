import { VStack } from "@/components/ui/vstack";
import QuestTaskCard from "./TaskCard/QuestTaskCard";
import { useEffect, useState } from "react";
import { getCurrentUserSubscribedQuestChallenges, subscribUserToQuestChallenge } from "@/services/userService";
import { SubscribedQuestChallenge } from "@/types/QuestChallenge";
import { getAllQuestChallenges } from "@/services/questChallengeService";
import { Task } from "@/types/Task";
import { Text } from "@/components/ui/text";

export const QuestChallengesList = () => {
  const [subscribedQuestChallenges, setSubscribedQuestChallenges] = useState<SubscribedQuestChallenge[]>([]);
  const [allQuestChallenges, setAllQuestChallenges] = useState<Task[]>([]);
  useEffect(() => {
    const fetchQuestChallenges = async () => {
      try {
        const subscribedChallenges = await getCurrentUserSubscribedQuestChallenges();
        setSubscribedQuestChallenges(subscribedChallenges);
        const allChallenges = await getAllQuestChallenges();
        setAllQuestChallenges(allChallenges);
      } catch (error) {
        console.error("Error fetching quest challenges:", error);
      }
    };
    fetchQuestChallenges();
  }, []);
  
  return (
    <VStack className="gap-4">
    {allQuestChallenges.map((challenge) => (
      <QuestTaskCard
        key={challenge.id}
        {...challenge}
        badges={challenge.badges?.map((badge) => badge.name) ?? []}
        active={!subscribedQuestChallenges.some(
          (sc) => sc.id === challenge.id
        )}
        taskButton={<Text className="bg-black rounded-full text-white font-semibold py-2 px-5">Accept</Text>}
        onComplete={() => {
          subscribUserToQuestChallenge(challenge.id);
          setSubscribedQuestChallenges((prev) => [
            ...prev,
            { id: challenge.id, completed: false },
          ]);
        }}
      />
    ))}
    </VStack>
  );
};
