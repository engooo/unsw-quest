import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { addCurrentUserBadges, addCurrentUserPoints, completeUserIndividualTask } from "@/services/userService";
import { Task } from "@/types/Task";
import TaskCard from "./TaskCard/QuestTaskCard";

interface UpcomingTasksListProps {
  tasks: Task[];
  onRefresh: () => void;
}

export const UpcomingTasksList: React.FC<UpcomingTasksListProps> = ({ tasks, onRefresh }) => {
  if (tasks.length === 0) {
    return <Text>No upcoming tasks.</Text>;
  }

  return (
    <VStack className="gap-4">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          {...task}
          badges={task.badges ?? []}
          active={!task.complete}
          taskButton={<Text className="bg-black rounded-full text-white font-semibold py-2 px-5">Complete</Text>}
          onComplete={async () => {
            await completeUserIndividualTask(task.id);
            if (task.points) {
              await addCurrentUserPoints(task.points);
              alert(`You have earned ${task.points} points!`);
            }
            if (task.badges && task.badges.length > 0) {
              await addCurrentUserBadges(task.badges);
              alert(`You have collected the following badges: ${task.badges.join(', ')}!`);
            }
            onRefresh();
          }}
        />
      ))}
    </VStack>
  );
};