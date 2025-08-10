import { Text } from '@/components/library/ui/text';
import { VStack } from '@/components/library/ui/vstack';
import { Task } from '@/types/Task';
import TaskCard from './TaskCard/QuestTaskCard';
import { ScrollView } from 'react-native';
import { Box } from '@/components/library/ui/box';

interface UpcomingTasksListProps {
  tasks: Task[];
  onRefresh: () => void;
}

const CompletedTasksList: React.FC<UpcomingTasksListProps> = ({ tasks, onRefresh }) => {
  if (tasks.length === 0) {
    return <Text>No completed tasks.</Text>;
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
              taskButton={<></>}
            />
          ))}
        </VStack>
      </Box>
    </ScrollView>
  );
};

export default CompletedTasksList;
