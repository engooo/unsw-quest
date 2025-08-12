import { VStack } from '@/components/library/ui/vstack';
import QuestTaskCard from './TaskCard/QuestTaskCard';
import { Task } from '@/types/Task';
import { Text } from '@/components/library/ui/text';
import { subscribUserToQuestChallenge } from '@/services/userService';
import { SubscribedQuestChallenge } from '@/types/QuestChallenge';
import { ScrollView } from 'react-native';
import { Box } from '@/components/library/ui/box';

interface QuestChallengesListProps {
  allQuests: Task[];
  subscribedQuestChallenges: SubscribedQuestChallenge[];
  onRefresh: () => void;
}

const QuestChallengesList: React.FC<QuestChallengesListProps> = ({
  allQuests,
  subscribedQuestChallenges,
  onRefresh,
}) => {
  if (allQuests.length === 0) {
    return (
      <Box className="flex-1 items-center py-20">
        <Text className="text-lg text-gray-500 text-center">No quest challenges</Text>
      </Box>
    );
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Box className="flex-1">
        <VStack className="gap-4">
          {allQuests.map((challenge) => (
            <QuestTaskCard
              key={challenge.id}
              {...challenge}
              badges={challenge.badges ?? []}
              active={!subscribedQuestChallenges.some((sc) => sc.id === challenge.id)}
              taskButton={
                <Text className="bg-black rounded-full text-white font-semibold py-2 px-5">
                  {!subscribedQuestChallenges.some((sc) => sc.id === challenge.id) ? (
                    <>Accept</>
                  ) : (
                    <>Accepted</>
                  )}
                </Text>
              }
              onComplete={async () => {
                await subscribUserToQuestChallenge(challenge.id);
                onRefresh();
              }}
            />
          ))}
        </VStack>
      </Box>
    </ScrollView>
  );
};

export default QuestChallengesList;
