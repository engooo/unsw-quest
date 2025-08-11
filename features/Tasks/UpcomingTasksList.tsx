import ShareTaskButton from '@/components/ShareOptions';
import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { PointActivity } from '@/constants/pointActivity';
import { useAlerts } from '@/hooks/useAlerts';
import { completeSharedTask } from '@/services/sharedTaskService';
import { processTaskCompletionStreak } from '@/services/streakService';
import {
  addCurrentUserBadges,
  addCurrentUserPoints,
  completeUserIndividualTask,
} from '@/services/userService';
import { Task } from '@/types/Task';
import React from 'react';
import { ScrollView } from 'react-native';
import TaskCard from './TaskCard/QuestTaskCard';

interface UpcomingTasksListProps {
  tasks: Task[];
  onRefresh: () => void;
  onStreakRefresh?: () => void;
}

const UpcomingTasksList: React.FC<UpcomingTasksListProps> = ({
  tasks,
  onRefresh,
  onStreakRefresh,
}) => {
  const { showSuccess } = useAlerts();

  if (tasks.length === 0) {
    return (
      <Box className="flex-1 items-center py-20">
        <Text className="text-lg text-gray-500 text-center">No upcoming tasks</Text>
      </Box>
    );
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <Box className="flex-1">
        <VStack className="gap-4">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              {...task}
              badges={task.badges ?? []}
              active={!task.complete}
              taskButton={
                <Text className="bg-black rounded-full text-white font-semibold py-2 px-5">
                  Complete
                </Text>
              }
              onComplete={async () => {
                if (task.shared) {
                  await completeSharedTask(task.id);
                } else {
                  await completeUserIndividualTask(task.id);
                }
                if (task.points) {
                  await addCurrentUserPoints(task.points, PointActivity.QuestChallenge);
                  showSuccess(`You have earned ${task.points} points!`);
                }
                if (task.badges && task.badges.length > 0) {
                  await addCurrentUserBadges(task.badges);
                  showSuccess(
                    `You have collected the following badges: ${task.badges.join(', ')}!`,
                  );
                }

                await processTaskCompletionStreak();
                onStreakRefresh?.();

                onRefresh();
              }}
            >
              {task.shared ? (
                <ShareTaskButton taskId={task.id} ownerId={task.ownerId as string} />
              ) : null}
            </TaskCard>
          ))}
        </VStack>
      </Box>
    </ScrollView>
  );
};

export default UpcomingTasksList;
