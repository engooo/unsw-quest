import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Task } from "@/types/Task";
import TaskCard from "./TaskCard/QuestTaskCard";

interface UpcomingTasksListProps {
  tasks: Task[];
  onRefresh: () => void;
}

export const CompletedTasksList: React.FC<UpcomingTasksListProps> = ({ tasks, onRefresh }) => {
  if (tasks.length === 0) {
    return <Text>No completed tasks.</Text>;
  }

  return (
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
  );
};