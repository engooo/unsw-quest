import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { subscribUserToQuestChallenge } from '@/services/userService';
import { SubscribedQuestChallenge } from '@/types/QuestChallenge';
import { Task } from '@/types/Task';
import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import QuestTaskCard from './TaskCard/QuestTaskCard';
import TaskPreviewModal from './TaskPreview/TaskPreviewModal';
import { Button, ButtonText } from '@/components/library/ui/button';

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
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [selectedTaskIsSubscribed, setSelectedTaskIsSubscribed] = useState(false);

  if (allQuests.length === 0) {
    return (
      <Box className="flex-1 items-center py-20">
        <Text className="text-lg text-gray-500 text-center">No quest challenges</Text>
      </Box>
    );
  }

  const handleTaskPress = (task: Task) => {
    const isSubscribed = subscribedQuestChallenges.some((sc) => sc.id === task.id);
    setSelectedTask(task);
    setSelectedTaskIsSubscribed(isSubscribed);
    setShowPreviewModal(true);
  };

  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Box className="flex-1">
          <VStack className="gap-4">
            {allQuests.map((challenge) => (
              <QuestTaskCard
                key={challenge.id}
                {...challenge}
                badges={challenge.badges ?? []}
                active={!subscribedQuestChallenges.some((sc) => sc.id === challenge.id)}
                onPress={() => handleTaskPress(challenge)}
                taskButton={
                  <Button
                    className="bg-black rounded-lg px-4 py-2 shadow-sm"
                    onPress={async () => {
                      await subscribUserToQuestChallenge(challenge.id);
                      onRefresh();
                    }}
                  >
                    <ButtonText className="text-white font-semibold text-sm">
                      {!subscribedQuestChallenges.some((sc) => sc.id === challenge.id) ? (
                        <>Accept</>
                      ) : (
                        <>Accepted</>
                      )}
                    </ButtonText>
                  </Button>
                }
              />
            ))}
          </VStack>
        </Box>
      </ScrollView>

      <TaskPreviewModal
        task={selectedTask}
        isOpen={showPreviewModal}
        isQuestChallenge={true}
        isSubscribed={selectedTaskIsSubscribed}
        onClose={() => {
          setShowPreviewModal(false);
          setSelectedTask(null);
          setSelectedTaskIsSubscribed(false);
        }}
      />
    </>
  );
};

export default QuestChallengesList;
