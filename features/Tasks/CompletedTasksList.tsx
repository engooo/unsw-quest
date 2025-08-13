import { Box } from '@/components/library/ui/box';
import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { Task } from '@/types/Task';
import React, { useState } from 'react';
import { ScrollView } from 'react-native';
import TaskCard from './TaskCard/QuestTaskCard';
import TaskPreviewModal from './TaskPreview/TaskPreviewModal';

interface UpcomingTasksListProps {
  tasks: Task[];
  onRefresh: () => void;
}

const CompletedTasksList: React.FC<UpcomingTasksListProps> = ({ tasks, onRefresh }) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showPreviewModal, setShowPreviewModal] = useState(false);

  if (tasks.length === 0) {
    return (
      <Box className="flex-1 items-center py-20">
        <Text className="text-lg text-gray-500 text-center">No completed tasks</Text>
      </Box>
    );
  }

  const handleTaskPress = (task: Task) => {
    setSelectedTask(task);
    setShowPreviewModal(true);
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
                taskButton={<></>}
              />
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
    </>
  );
};

export default CompletedTasksList;
