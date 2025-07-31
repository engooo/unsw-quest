import Tabs from '@/app/components/Tabs';
import TimeFilterComponent, { TimeFilter } from '@/app/components/TimeFilter';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { VStack } from '@/components/ui/vstack';
import {
  subscribeToAllTimeCollegeLeaderboard,
  subscribeToAllTimeLeaderboard,
  subscribeToDailyCollegeLeaderboard,
  subscribeToDailyLeaderboard,
  subscribeToTermCollegeLeaderboard,
  subscribeToTermLeaderboard,
  subscribeToWeeklyCollegeLeaderboard,
  subscribeToWeeklyLeaderboard,
} from '@/services/leaderboardService';
import { getCurrentUserCollege } from '@/services/userService';
import { User } from '@/types/User';
import { LinearGradient } from 'expo-linear-gradient';
import { useCallback, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import UserLeaderBoard from './UserLeaderboard';
import { CollegeLeaderboard } from '@/types/CollegeLeaderboard';
import CollegeLeaderboardList from './CollegeLeaderboardList';
import ActivityFilterComponent, { ActivityFilter } from '@/app/components/ActivityFilter';
import { PointActivity } from '@/constants/pointActivity';
import { useFocusEffect } from 'expo-router';
import { Text } from '@/components/ui/text';

const LeaderboardScreen = () => {
  const [userCollege, setUserCollege] = useState<string>('');
  const [users, setUsers] = useState<User[]>([]);
  const [colleges, setColleges] = useState<CollegeLeaderboard[]>([]);
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('All-Time');
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>(PointActivity.AllPoints);

  const refreshUserCollege = useCallback(async () => {
    try {
      setUserCollege(await getCurrentUserCollege());
    } catch (error) {
      console.error("Error fetching user's college:", error);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      refreshUserCollege();
    }, [refreshUserCollege]),
  );

  useEffect(() => {
    let unsubscribe: (() => void) | null = null;

    const setupRealtimeListener = () => {
      const handleUpdate = (updatedUsers: User[]) => {
        const sortedUsers = [...updatedUsers].sort((a, b) => b.points - a.points);
        setUsers(sortedUsers);
      };

      const subscriptionMap: {
        [key in TimeFilter]: (
          callback: (users: User[]) => void,
          activityFilter: ActivityFilter,
        ) => () => void;
      } = {
        'All-Time': subscribeToAllTimeLeaderboard,
        Daily: subscribeToDailyLeaderboard,
        Weekly: subscribeToWeeklyLeaderboard,
        Term: subscribeToTermLeaderboard,
      };

      const subscriptionFunction = subscriptionMap[timeFilter];
      if (subscriptionFunction) {
        unsubscribe = subscriptionFunction(handleUpdate, activityFilter);
      }
    };

    setupRealtimeListener();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [timeFilter, activityFilter]);

  useEffect(() => {
    let unsubscribe: (() => void) | null = null;

    const setupRealtimeListener = () => {
      const handleUpdate = (updatedColleges: CollegeLeaderboard[]) => {
        const sortedColleges = [...updatedColleges].sort((a, b) => b.points - a.points);
        setColleges(sortedColleges);
      };

      const subscriptionMap: {
        [key in TimeFilter]: (
          callback: (colleges: CollegeLeaderboard[]) => void,
          activityFilter: ActivityFilter,
        ) => () => void;
      } = {
        'All-Time': subscribeToAllTimeCollegeLeaderboard,
        Daily: subscribeToDailyCollegeLeaderboard,
        Weekly: subscribeToWeeklyCollegeLeaderboard,
        Term: subscribeToTermCollegeLeaderboard,
      };

      const subscriptionFunction = subscriptionMap[timeFilter];
      if (subscriptionFunction) {
        unsubscribe = subscriptionFunction(handleUpdate, activityFilter);
      }
    };

    setupRealtimeListener();

    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [timeFilter, activityFilter]);

  const tabs = [
    {
      title: userCollege,
      content:
        users.filter((user: User) => user.college === userCollege).length === 0 ? (
          <Text className="text-center text-gray-500 mt-4">No Leaderboard Activity.</Text>
        ) : (
          <UserLeaderBoard
            users={users.filter((user: User) => user.college === userCollege)}
            displayCollege={false}
          />
        ),
    },
    {
      title: 'Overall',
      content:
        users.length === 0 ? (
          <Text className="text-center text-gray-500 mt-4">No Leaderboard Activity.</Text>
        ) : (
          <UserLeaderBoard users={users} displayCollege={true} />
        ),
    },
    {
      title: 'Colleges',
      content:
        colleges.length === 0 ? (
          <Text className="text-center text-gray-500 mt-4">No Leaderboard Activity.</Text>
        ) : (
          <CollegeLeaderboardList colleges={colleges} />
        ),
    },
  ];
  return (
    <LinearGradient colors={['#FFFFFF', '#FEF9C3']} style={{ flex: 1 }}>
      <SafeAreaView edges={['top']} style={{ flex: 1 }}>
        <VStack className="flex-1 p-4">
          <HStack className="justify-between items-center mb-4">
            <Heading>Leaderboard</Heading>
          </HStack>

          <TimeFilterComponent
            selectedFilter={timeFilter}
            onFilterChange={(filter: TimeFilter) => setTimeFilter(filter)}
            showLabel={false}
          />

          <ActivityFilterComponent
            selectedFilter={activityFilter}
            onFilterChange={(filter: ActivityFilter) => setActivityFilter(filter)}
            showLabel={true}
          />

          <Tabs tabs={tabs} defaultTab="Overall" />
        </VStack>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default LeaderboardScreen;
