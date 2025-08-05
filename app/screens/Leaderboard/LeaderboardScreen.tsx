import ActivityFilterComponent, { ActivityFilter } from '@/app/components/ActivityFilter';
import Tabs from '@/app/components/Tabs';
import TimeFilterComponent, { TimeFilter } from '@/app/components/TimeFilter';
import { Heading } from '@/components/ui/heading';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { collegeList } from '@/constants/CollegeList';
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
import { getAllUsers, getCurrentUserCollege } from '@/services/userService';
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
  const [allUsers, setAllUsers] = useState<User[]>([]);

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

  const mergeUsersWithLeaderboardData = useCallback(
    (leaderboardUsers: User[], allUsersList: User[]): User[] => {
      const leaderboardMap = new Map(leaderboardUsers.map((user) => [user.id, user]));

      return allUsersList
        .map((user) => {
          const leaderboardUser = leaderboardMap.get(user.id);
          return {
            ...user,
            points: leaderboardUser?.points || 0,
          };
        })
        .sort((a, b) => b.points - a.points);
    },
    [],
  );

  const mergeCollegesWithLeaderboardData = useCallback(
    (leaderboardColleges: CollegeLeaderboard[]): CollegeLeaderboard[] => {
      const leaderboardMap = new Map(leaderboardColleges.map((college) => [college.name, college]));

      return collegeList
        .map((collegeName) => {
          const leaderboardCollege = leaderboardMap.get(collegeName);
          return {
            name: collegeName,
            points: leaderboardCollege?.points || 0,
          };
        })
        .sort((a, b) => b.points - a.points);
    },
    [],
  );

  const mergedUsers = mergeUsersWithLeaderboardData(currentUsers, allUsers);
  const mergedColleges = mergeCollegesWithLeaderboardData(currentColleges);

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
    const loadAllUsers = async () => {
      try {
        const users = await getAllUsers();
        setAllUsers(users);
      } catch (error) {
        console.error('Error loading all users:', error);
      }
    };

    loadAllUsers();
  }, []);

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
          const unsubscribe = subscriptionFunction((updatedUsers: User[]) => {
            const sortedUsers = [...updatedUsers].sort((a, b) => b.points - a.points);
            setCachedUserData((prev) => ({
              ...prev,
              [timeFilter]: {
                ...prev[timeFilter],
                [activityFilter]: sortedUsers,
              },
            }));
          }, activityFilter);
          unsubscribeFunctions.push(unsubscribe);
        }
      });
    });

    timeFilters.forEach((timeFilter) => {
      activityFilters.forEach((activityFilter) => {
        const subscriptionFunction = subscriptionMapColleges[timeFilter];
        if (subscriptionFunction) {
          const unsubscribe = subscriptionFunction((updatedColleges: CollegeLeaderboard[]) => {
            const sortedColleges = [...updatedColleges].sort((a, b) => b.points - a.points);
            setCachedCollegeData((prev) => ({
              ...prev,
              [timeFilter]: {
                ...prev[timeFilter],
                [activityFilter]: sortedColleges,
              },
            }));
          }, activityFilter);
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
        mergedUsers.filter((user: User) => user.college === userCollege).length === 0 ? (
          <Text className="text-center text-gray-500 mt-4">No users found for this college.</Text>
        ) : (
          <UserLeaderBoard
            users={mergedUsers.filter((user: User) => user.college === userCollege)}
            displayCollege={false}
          />
        ),
    },
    {
      title: 'Overall',
      content:
        mergedUsers.length === 0 ? (
          <Text className="text-center text-gray-500 mt-4">No users found.</Text>
        ) : (
          <UserLeaderBoard users={mergedUsers} displayCollege={true} />
        ),
    },
    {
      title: 'Colleges',
      content:
        mergedColleges.length === 0 ? (
          <Text className="text-center text-gray-500 mt-4">No colleges found.</Text>
        ) : (
          <CollegeLeaderboardList colleges={mergedColleges} />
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
