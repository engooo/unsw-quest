import React from "react";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Pressable } from "@/components/ui/pressable";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Ionicons } from "@expo/vector-icons";

interface StatCardProps {
  label: string;
  value: number | string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value }) => (
  <Box className="flex-1 bg-white rounded-2xl p-4 shadow-sm items-center justify-center">
    <Text className="text-3xl font-bold text-primary-600 dark:text-primary-400">
      {value}
    </Text>
    <Text className="text-xs text-gray-500 mt-1 text-center">{label}</Text>
  </Box>
);

interface QuickAccessItem {
  label: string;
  description: string;
  icon: React.ReactNode;
  /** Route name or path of the file inside app/(tabs) */
  route: string;
}

type QuickCardProps = QuickAccessItem & { onPress: () => void };

const QuickAccessCard: React.FC<QuickCardProps> = ({
  label,
  description,
  icon,
  onPress,
}) => (
  <Pressable
    className="flex-1 bg-white rounded-2xl p-4 items-center justify-center shadow-sm"
    onPress={onPress}
  >
    {icon}
    <Text className="mt-2 font-semibold text-sm text-center dark:text-gray-100">
      {label}
    </Text>
    <Text className="text-xs text-gray-500 text-center mt-1">{description}</Text>
  </Pressable>
);

export const DashboardScreen: React.FC = () => {
  const router = useRouter();

  const quickAccessData: QuickAccessItem[] = [
    {
      label: "Games",
      description: "Play minigames",
      icon: (
        <Box className="bg-yellow-200 rounded-md p-2">
          <Ionicons name="game-controller" size={24} color="black" />
        </Box>
      ),
      route: "/games",
    },
    {
      label: "Map",
      description: "Explore campus",
      icon: (
        <Box className="bg-yellow-200 rounded-md p-2">
          <Ionicons name="map" size={24} color="black" />
        </Box>
      ),
      route: "/map",
    },
    {
      label: "Resources",
      description: "Access study materials",
      icon: (
        <Box className="bg-yellow-200 rounded-md p-2">
          <Ionicons name="book" size={24} color="black" />
        </Box>
      ),
      route: "/resources",
    },
    {
      label: "Leaderboard",
      description: "View rankings",
      icon: (
        <Box className="bg-yellow-200 rounded-md p-2">
          <Ionicons name="trophy" size={24} color="black" />
        </Box>
      ),
      route: "/leaderboard",
    },
  ];

  return (
    <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1 }}>
          <VStack className="px-4 pt-4 pb-20 gap-6">
            <Text className="text-3xl font-extrabold">UNSW Quest</Text>

            <HStack className="gap-3">
              {/* TODO: Replace with actual user data */}
              <StatCard label="Upcoming Events" value={2} />
              <StatCard label="Pending Tasks" value={4} />
              <StatCard label="Quest Points" value={3900} />
            </HStack>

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
            <VStack className="bg-white rounded-2xl p-4 shadow-sm gap-4">
              <HStack className="justify-between items-center">
                <Text className="text-lg font-semibold dark:text-gray-100">Upcoming Events</Text>
                <Pressable onPress={() => router.push('/events')}>
                  <HStack className="items-center gap-1">
                    <Text className="text-sm text-gray-500">View All</Text>
                    <Ionicons name="arrow-forward" size={14} color="gray" />
                  </HStack>
                </Pressable>
              </HStack>
              <Box className="w-full h-14 bg-gray-100 rounded-xl items-center justify-center">
                <Text className="text-sm text-gray-500 italic">No upcoming events</Text>
              </Box>
            </VStack>
          </VStack>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default DashboardScreen;
