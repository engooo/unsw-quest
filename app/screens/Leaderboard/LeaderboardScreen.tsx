import Tabs from "@/app/components/Tabs";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import { getCurrentUserCollege } from "@/services/userService";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CollegeLeaderboard from "./HouseLeaderboard";
import GlobalLeaderboard from "./OverallIndividualLeaderboard";
import PerCollegeLeaderboard from "./PerCollegeLeaderboard";

const LeaderboardScreen = () => {
    const [userCollege, setUserCollege] = useState<string>('');

    useEffect(() => {
        const fetchUserCollege = async () => {
            try {
                const college = await getCurrentUserCollege();
                if (college) {
                    setUserCollege(college);
                }
            } catch (error) {
                console.error('Error fetching user college:', error);
            }
        };

        fetchUserCollege();
    }, []);

    const tabs = [
        {
            title: userCollege,
            content: <PerCollegeLeaderboard />
        },
        {
            title: "Overall",
            content: <GlobalLeaderboard />
        },
        {
            title: "Colleges",
            content: <CollegeLeaderboard />
        }
    ];

    return (
        <LinearGradient colors={["#FFFFFF", "#FEF9C3"]} style={{ flex: 1 }}>
      <SafeAreaView edges={["top"]} style={{ flex: 1 }}>
        <VStack className="flex-1 p-4">
          <HStack className="justify-between items-center mb-4">
            <Heading>Leaderboard</Heading>
          </HStack>

          <Tabs tabs={tabs} defaultTab="Overall" />
          
        </VStack>
      </SafeAreaView>
    </LinearGradient>
    );
};

export default LeaderboardScreen;
