import React from 'react';
import { FlatList } from 'react-native';
import LeaderboardRow from './LeaderboardRow';
import { User } from '@/types/User';

const UserLeaderBoard: React.FC<{ users: User[]; displayCollege?: boolean }> = ({
  users,
  displayCollege = false,
}) => {
  return (
    <FlatList
      data={users}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <LeaderboardRow user={item} rank={index + 1} showCollege={displayCollege} />
      )}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}
    />
  );
};

export default UserLeaderBoard;
