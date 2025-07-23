// User template for UNSW Quest

import { Task } from "react-native";
import { Badge, exampleBadge } from "./Badge";
import { College, exampleCollege } from "./College";
import { SubscribedQuestChallenge } from "./QuestChallenge";
import { Timestamp } from "firebase/firestore";
import { exampleTask } from "./Task";

export interface User {
  id: string
  name: string;
  email: string;
  college: College;
  badges?: Badge[];
  points: number;
  tasks?: Task[]; // this should be a subcollection of user tasks
  questChallenges?: SubscribedQuestChallenge[]; // this should be a subcollection of user quest challenges
  join_date: Timestamp;
  avatarUrl?:  string
  events?: string[];
  visited?: string[];
  currentStreak?: number;
  streakGoal?: number;
}

// export const exampleUser: User = {
//   name: 'johndoe0',
//   email: 'john.doe@example.com',
//   college: exampleCollege,
//   badges: [exampleBadge],
//   points: 1000,
//   join_date: Timestamp.fromDate(new Date()),
//   tasks: [exampleTask]
// };
