import React, { useEffect, useState } from "react";
import StatCard from "./StatCard";
import EventTile from "./EventTile";
import QuickAccessCard, { QuickAccessItem } from "./QuickAccess";
import { ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Ionicons } from "@expo/vector-icons";
import { 
  getCurrentUserQuestPoints, 
  getCurrentUserSubscribedEvents, 
  getCurrentUserSubscribedTasks 
} from "@/services/userService";
import { TaskCard } from "@/app/screens/Dashboard/PendingTasksProps";
import { Task } from "@/types/Task";

export const DashboardScreen: React.FC = () => {
  const router = useRouter();
  const [upcomingEventsCount, setUpcomingEventsCount] = useState<number>(0);
  const [pendingTasksCount, setPendingTasksCount] = useState<number>(0);
  const [questPoints, setQuestPoints] = useState<number>(0);
  const [pendingTasks, setPendingTasks] = useState<Task[]>();

  useEffect(() => {
    (async () => {
      try {
        const events = (await getCurrentUserSubscribedEvents()).length;
        setUpcomingEventsCount(events);
        const tasksCount = (await getCurrentUserSubscribedTasks())
                            .filter((task: Task) => task.complete === false).length;
        setPendingTasksCount(tasksCount);
        const tasks = (await getCurrentUserSubscribedTasks());
        setPendingTasks(tasks);
        const points = await getCurrentUserQuestPoints();
        setQuestPoints(points);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    })();
  }, []);

  const quickAccessData: QuickAccessItem[] = [
    {
      label: "Games",
      description: "Play minigames",
      icon: (
        <Box className="bg-yellow-200 rounded-md p-2">
          <Ionicons name="game-controller" size={24} color="black" />
        </Box>
      ),
      route: "games",
    },
    {
      label: "Map",
      description: "Explore campus",
      icon: (
        <Box className="bg-yellow-200 rounded-md p-2">
          <Ionicons name="map" size={24} color="black" />
        </Box>
      ),
      route: "map",
    },
    {
      label: "Resources",
      description: "Access study materials",
      icon: (
        <Box className="bg-yellow-200 rounded-md p-2">
          <Ionicons name="book" size={24} color="black" />
        </Box>
      ),
      route: "resources",
    },
    {
      label: "Leaderboard",
      description: "View rankings",
      icon: (
        <Box className="bg-yellow-200 rounded-md p-2">
          <Ionicons name="trophy" size={24} color="black" />
        </Box>
      ),
      route: "leaderboard",
    },
  ];

  return (
    <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          <VStack className="px-4 pt-4 pb-20 gap-6">
            <Text className="text-3xl font-extrabold">UNSW Quest</Text>

            {/* StatCards */}
            <HStack className="gap-3">
              <StatCard label="Upcoming Events" value={upcomingEventsCount} onPress={() => router.push("events")} />
              <StatCard label="Pending Tasks" value={pendingTasksCount} onPress={() => router.push("tasks")} />
              <StatCard label="Quest Points" value={questPoints} onPress={() => router.push("account")} />
            </HStack>

            {/* Quick Access Card */}
            <VStack className="bg-white rounded-2xl p-4 shadow-sm gap-4">
              <Text className="text-lg font-semibold dark:text-gray-100">Quick Access</Text>
              <HStack className="flex-wrap justify-center" style={{ rowGap: 16, columnGap: 16 }}>
                {quickAccessData.map((item) => (
                  <Box key={item.label} style={{ width: "45%" }}>
                    <QuickAccessCard
                      {...item}
                      onPress={() => router.push(item.route)}
                    />
                  </Box>
                ))}
              </HStack>
            </VStack>

            {/* Upcoming Events */}
            <VStack className="bg-white rounded-2xl p-4 shadow-sm gap-4">
              <HStack className="justify-between items-center">
                <Text className="text-lg font-semibold dark:text-gray-100">Upcoming Events</Text>
                <Pressable onPress={() => router.push("events")}>
                  <Text className="text-sm text-gray-400 font-medium">View All →</Text>
                </Pressable>
              </HStack>
              <EventTile title="Welcome BBQ" time="Thu, 18 July • 5:00 PM" />
              <EventTile title="Trivia Night" time="Fri, 19 July • 7:30 PM" />
              <EventTile title="Beach Day Outing" time="Sat, 20 July • 10:00 AM" />
            </VStack>
            
            {/* Pending Tasks */}
            <VStack className="bg-white rounded-2xl p-4 shadow-sm gap-4">
              <HStack space="sm" className="justify-between">
                <Text className="text-lg font-semibold dark:text-gray-100">Pending Tasks</Text>
                <Pressable
                  onPress={() => router.push("tasks")}
                >
                  <Text size="md">View All →</Text>
                </Pressable>
              </HStack>

              {pendingTasks && pendingTasks.length > 0 ? (
                pendingTasks
                  .filter((task: Task) => task.complete === false)
                  .sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
                  .slice(0, 3)
                  .map((task: Task, index: number) => (
                    <TaskCard 
                      key={index} 
                      title={task.title}
                      points={task.points}
                      timeStamp={task.timestamp}
                    />
                  ))
              ) : (
                <Text size='md' className="text-center text-gray-500 mt-4">No pending tasks</Text>
              )}
            </VStack>

          </VStack>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default DashboardScreen;
