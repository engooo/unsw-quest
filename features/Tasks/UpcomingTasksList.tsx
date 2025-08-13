import ShareOptionsModal from '@/components/ShareOptions';
import { Box } from '@/components/library/ui/box';
import { Button, ButtonText } from '@/components/library/ui/button';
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
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Pressable, ScrollView } from 'react-native';
import TaskCard from './TaskCard/QuestTaskCard';
import TaskPreviewModal from './TaskPreview/TaskPreviewModal';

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
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareTask, setShareTask] = useState<Task | null>(null);

  if (tasks.length === 0) {
    return (
      <Box className="flex-1 items-center py-20">
        <Text className="text-lg text-gray-500 text-center">No upcoming tasks</Text>
      </Box>
    );
  }

  const handleTaskPress = (task: Task) => {
    setSelectedTask(task);
    setShowPreviewModal(true);
  };

  const handleSharePress = (task: Task) => {
    setShareTask(task);
    setShowShareModal(true);
  };

  const handleTaskCompletion = (task: Task) => {
    return async () => {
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
        showSuccess(`You have collected the following badges: ${task.badges.join(', ')}!`);
      }

      await processTaskCompletionStreak();
      onStreakRefresh?.();

      onRefresh();
    };
  };

  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Box className="flex-1">
          <VStack className="gap-4">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                {...task}
                badges={task.badges ?? []}
                active={!task.complete}
                onPress={() => handleTaskPress(task)}
                taskButton={
                  <Button
                    className="bg-black rounded-lg px-4 py-2 shadow-sm"
                    onPress={handleTaskCompletion(task)}
                  >
                    <ButtonText className="text-white font-semibold text-sm">Complete</ButtonText>
                  </Button>
                }
              >
                {task.shared ? (
                  <Pressable onPress={() => handleSharePress(task)}>
                    <Ionicons name="people-outline" size={30} color="black" />
                  </Pressable>
                ) : null}
              </TaskCard>
            ))}
          </VStack>
        </Box>
      </ScrollView>

      <TaskPreviewModal
        task={selectedTask}
        isOpen={showPreviewModal}
        onClose={() => {
          setShowPreviewModal(false);
          setSelectedTask(null);
        }}
      />

      {shareTask && (
        <ShareOptionsModal
          taskId={shareTask.id}
          ownerId={shareTask.ownerId as string}
          isOpen={showShareModal}
          onClose={() => {
            setShowShareModal(false);
            setShareTask(null);
            onRefresh();
          }}
        />
      )}
    </>
  );
};

export default UpcomingTasksList;
