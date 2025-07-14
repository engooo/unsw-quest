import React from "react";
import { FlatList } from "react-native";
import LeaderboardRow from "./LeaderboardRow";

// Default example users for demonstration
const defaultUsers = [
  {
    id: '1',
    name: 'Alice Johnson',
    avatarUrl: undefined,
    points: 2850,
    rank: 1,
    isYou: false,
  },
  {
    id: '2',
    name: 'Bob Smith',
    avatarUrl: undefined,
    points: 2750,
    rank: 2,
    isYou: true,
  },
  {
    id: '3',
    name: 'Charlie Brown',
    avatarUrl: undefined,
    points: 2650,
    rank: 3,
    isYou: false,
  },
  {
    id: '4',
    name: 'Diana Prince',
    avatarUrl: undefined,
    points: 2550,
    rank: 4,
    isYou: false,
  },
  {
    id: '5',
    name: 'Ethan Hunt',
    avatarUrl: undefined,
    points: 2450,
    rank: 5,
    isYou: false,
  },
  {
    id: '6',
    name: 'Fiona Green',
    avatarUrl: undefined,
    points: 2350,
    rank: 6,
    isYou: false,
  },
  {
    id: '7',
    name: 'George Wilson',
    avatarUrl: undefined,
    points: 2250,
    rank: 7,
    isYou: false,
  },
  {
    id: '8',
    name: 'Hannah Davis',
    avatarUrl: undefined,
    points: 2150,
    rank: 8,
    isYou: false,
  },
];

const PerCollegeLeaderboard: React.FC = () => {
  return (
    <FlatList
      data={defaultUsers}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <LeaderboardRow user={item} rank={index + 1} />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}
    />
  );
};

export default PerCollegeLeaderboard;
