import React from "react";
import { FlatList } from "react-native";
import LeaderboardRow from "./LeaderboardRow";
import { User } from "@/types/User";

const PerCollegeLeaderboard: React.FC<{ users: User[] }> = ({ users }) => {
  return (
    <FlatList
      data={users}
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
