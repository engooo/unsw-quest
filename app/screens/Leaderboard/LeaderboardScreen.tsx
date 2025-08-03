import ActivityFilterComponent, { ActivityFilter } from '@/app/components/ActivityFilter';
import Tabs from '@/app/components/Tabs';
import TimeFilterComponent, { TimeFilter } from '@/app/components/TimeFilter';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { PointActivity } from '@/constants/pointActivity';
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
import { CollegeLeaderboard } from '@/types/CollegeLeaderboard';
import { User } from '@/types/User';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import CollegeLeaderboardList from './CollegeLeaderboardList';
import UserLeaderBoard from './UserLeaderboard';

type CachedUserData = {
  [key in TimeFilter]: {
    [key in ActivityFilter]: User[];
  };
};

type CachedCollegeData = {
  [key in TimeFilter]: {
    [key in ActivityFilter]: CollegeLeaderboard[];
  };
};

const LeaderboardScreen = () => {
  const [userCollege, setUserCollege] = useState<string>('');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('All-Time');
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>(PointActivity.AllPoints);
  
  const [cachedUserData, setCachedUserData] = useState<CachedUserData>({
    'All-Time': {
      [PointActivity.AllPoints]: [],
      [PointActivity.QuestChallenge]: [],
      [PointActivity.QuestMate]: [],
      [PointActivity.CampusCloseUp]: [],
      [PointActivity.JourneyMap]: [],
      [PointActivity.Events]: [],
    },
    Daily: {
      [PointActivity.AllPoints]: [],
      [PointActivity.QuestChallenge]: [],
      [PointActivity.QuestMate]: [],
      [PointActivity.CampusCloseUp]: [],
      [PointActivity.JourneyMap]: [],
      [PointActivity.Events]: [],
    },
    Weekly: {
      [PointActivity.AllPoints]: [],
      [PointActivity.QuestChallenge]: [],
      [PointActivity.QuestMate]: [],
      [PointActivity.CampusCloseUp]: [],
      [PointActivity.JourneyMap]: [],
      [PointActivity.Events]: [],
    },
    Term: {
      [PointActivity.AllPoints]: [],
      [PointActivity.QuestChallenge]: [],
      [PointActivity.QuestMate]: [],
      [PointActivity.CampusCloseUp]: [],
      [PointActivity.JourneyMap]: [],
      [PointActivity.Events]: [],
    },
  });

  const [cachedCollegeData, setCachedCollegeData] = useState<CachedCollegeData>({
    'All-Time': {
      [PointActivity.AllPoints]: [],
      [PointActivity.QuestChallenge]: [],
      [PointActivity.QuestMate]: [],
      [PointActivity.CampusCloseUp]: [],
      [PointActivity.JourneyMap]: [],
      [PointActivity.Events]: [],
    },
    Daily: {
      [PointActivity.AllPoints]: [],
      [PointActivity.QuestChallenge]: [],
      [PointActivity.QuestMate]: [],
      [PointActivity.CampusCloseUp]: [],
      [PointActivity.JourneyMap]: [],
      [PointActivity.Events]: [],
    },
    Weekly: {
      [PointActivity.AllPoints]: [],
      [PointActivity.QuestChallenge]: [],
      [PointActivity.QuestMate]: [],
      [PointActivity.CampusCloseUp]: [],
      [PointActivity.JourneyMap]: [],
      [PointActivity.Events]: [],
    },
    Term: {
      [PointActivity.AllPoints]: [],
      [PointActivity.QuestChallenge]: [],
      [PointActivity.QuestMate]: [],
      [PointActivity.CampusCloseUp]: [],
      [PointActivity.JourneyMap]: [],
      [PointActivity.Events]: [],
    },
  });

  const currentUsers = cachedUserData[timeFilter][activityFilter];
  const currentColleges = cachedCollegeData[timeFilter][activityFilter];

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
    const unsubscribeFunctions: (() => void)[] = [];

    const timeFilters: TimeFilter[] = ['All-Time', 'Daily', 'Weekly', 'Term'];
    const activityFilters: ActivityFilter[] = [
      PointActivity.AllPoints,
      PointActivity.QuestChallenge,
      PointActivity.QuestMate,
      PointActivity.CampusCloseUp,
      PointActivity.JourneyMap,
      PointActivity.Events,
    ];

    const subscriptionMapUsers: {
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

    const subscriptionMapColleges: {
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

    timeFilters.forEach((timeFilter) => {
      activityFilters.forEach((activityFilter) => {
        const subscriptionFunction = subscriptionMapUsers[timeFilter];
        if (subscriptionFunction) {
          const unsubscribe = subscriptionFunction(
            (updatedUsers: User[]) => {
              const sortedUsers = [...updatedUsers].sort((a, b) => b.points - a.points);
              setCachedUserData((prev) => ({
                ...prev,
                [timeFilter]: {
                  ...prev[timeFilter],
                  [activityFilter]: sortedUsers,
                },
              }));
            },
            activityFilter,
          );
          unsubscribeFunctions.push(unsubscribe);
        }
      });
    });

    timeFilters.forEach((timeFilter) => {
      activityFilters.forEach((activityFilter) => {
        const subscriptionFunction = subscriptionMapColleges[timeFilter];
        if (subscriptionFunction) {
          const unsubscribe = subscriptionFunction(
            (updatedColleges: CollegeLeaderboard[]) => {
              const sortedColleges = [...updatedColleges].sort((a, b) => b.points - a.points);
              setCachedCollegeData((prev) => ({
                ...prev,
                [timeFilter]: {
                  ...prev[timeFilter],
                  [activityFilter]: sortedColleges,
                },
              }));
            },
            activityFilter,
          );
          unsubscribeFunctions.push(unsubscribe);
        }
      });
    });

    return () => {
      unsubscribeFunctions.forEach((unsubscribe) => unsubscribe());
    };
  }, []);

  const tabs = [
    {
      title: userCollege,
      content:
        currentUsers.filter((user: User) => user.college === userCollege).length === 0 ? (
          <Text className="text-center text-gray-500 mt-4">No Leaderboard Activity.</Text>
        ) : (
          <UserLeaderBoard
            users={currentUsers.filter((user: User) => user.college === userCollege)}
            displayCollege={false}
          />
        ),
    },
    {
      title: 'Overall',
      content:
        currentUsers.length === 0 ? (
          <Text className="text-center text-gray-500 mt-4">No Leaderboard Activity.</Text>
        ) : (
          <UserLeaderBoard users={currentUsers} displayCollege={true} />
        ),
    },
    {
      title: 'Colleges',
      content:
        currentColleges.length === 0 ? (
          <Text className="text-center text-gray-500 mt-4">No Leaderboard Activity.</Text>
        ) : (
          <CollegeLeaderboardList colleges={currentColleges} />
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
