import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import {
  addCurrentUserBadges,
  addCurrentUserPoints,
  completeUserIndividualTask,
} from '@/services/userService';
import { Task } from '@/types/Task';
import TaskCard from './TaskCard/QuestTaskCard';
import ShareTaskButton from '@/app/components/ShareOptions';
import { completeSharedTask } from '@/services/sharedTaskService';
import { processTaskCompletionStreak } from '@/services/streakService';
import { ScrollView } from 'react-native';
import { Box } from '@/components/ui/box';
import { PointActivity } from '@/constants/pointActivity';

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
  if (tasks.length === 0) {
    return <Text>No upcoming tasks.</Text>;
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
                  alert(`You have earned ${task.points} points!`);
                }
                if (task.badges && task.badges.length > 0) {
                  await addCurrentUserBadges(task.badges);
                  alert(`You have collected the following badges: ${task.badges.join(', ')}!`);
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