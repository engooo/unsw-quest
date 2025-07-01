import React from "react";
import { StatCard } from "./StatCard";
import { QuickAccessCard, QuickAccessItem } from "./QuickAccess";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { HStack } from "@/components/ui/hstack";
import { Ionicons } from "@expo/vector-icons";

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
      route: "/Leaderboard",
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
          </VStack>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default DashboardScreen;
