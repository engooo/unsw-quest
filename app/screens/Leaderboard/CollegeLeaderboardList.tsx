import React from "react";
import { FlatList } from "react-native";
import CollegeLeaderboardRow from './CollegeLeaderboardRow';
import { CollegeLeaderboard } from "@/types/CollegeLeaderboard";

const CollegeLeaderboardList: React.FC<{ colleges: CollegeLeaderboard[] }> = ({ colleges }) => {
  return (
    <FlatList
        data={colleges}
        keyExtractor={(item, index) => `${item.name}-${index}`}
        renderItem={({ item, index }) => (
          <CollegeLeaderboardRow college={item} rank={index + 1}/>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}
    />
  );
};

export default CollegeLeaderboardList;