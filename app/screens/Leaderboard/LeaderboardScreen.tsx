import Tabs from "@/app/components/Tabs";
import TimeFilterComponent, { TimeFilter } from "@/app/components/TimeFilter";
import { Heading } from "@/components/ui/heading";
import { HStack } from "@/components/ui/hstack";
import { VStack } from "@/components/ui/vstack";
import {
  subscribeToAllTimeLeaderboard,
  subscribeToDailyLeaderboard,
  subscribeToTermLeaderboard,
  subscribeToWeeklyLeaderboard
} from "@/services/leaderboardService";
import { getCurrentUserCollege } from "@/services/userService";
import { User } from "@/types/User";
import { LinearGradient } from "expo-linear-gradient";
import { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import CollegeLeaderboard from "./HouseLeaderboard";
import UserLeaderBoard from "./UserLeaderboard";

const LeaderboardScreen = () => {
  const [userCollege, setUserCollege] = useState<string>('');
  const [users, setUsers] = useState<User[]>([]);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('All-Time');
  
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
  
  useEffect(() => {
    let unsubscribe: (() => void) | null = null;
    
    const setupRealtimeListener = () => {
      const handleUpdate = (updatedUsers: User[]) => {
        const sortedUsers = [...updatedUsers].sort((a, b) => b.points - a.points);
        setUsers(sortedUsers);
      };

      const subscriptionMap: { [key in TimeFilter]: (callback: (users: User[]) => void) => () => void } = {
        'All-Time': subscribeToAllTimeLeaderboard,
        'Daily': subscribeToDailyLeaderboard,
        'Weekly': subscribeToWeeklyLeaderboard,
        'Term': subscribeToTermLeaderboard,
      };

      const subscriptionFunction = subscriptionMap[timeFilter];
      if (subscriptionFunction) {
        unsubscribe = subscriptionFunction(handleUpdate);
      }
    };
    
    setupRealtimeListener();
    
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [timeFilter]);
  
  const tabs = [
    {
      title: userCollege,
      content: <UserLeaderBoard users={users.filter((user: User) => user.college === userCollege)} />
    },
    {
      title: "Overall",
      content: <UserLeaderBoard users={users} displayCollege={true} />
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
    
    <TimeFilterComponent 
    selectedFilter={timeFilter}
    onFilterChange={(filter: TimeFilter) => setTimeFilter(filter)}
    showLabel={false}
    />
    
    <Tabs tabs={tabs} defaultTab="Overall" />
    
    </VStack>
    </SafeAreaView>
    </LinearGradient>
  );
};

export default LeaderboardScreen;
