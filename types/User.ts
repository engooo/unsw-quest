// User template for UNSW Quest

import { Task } from "react-native";
import { Badge, exampleBadge } from "./Badge";
import { College, exampleCollege } from "./College";
import { exampleId, Id } from "./Id";
import { SubscribedQuestChallenge } from "./QuestChallenge";

export interface User {
  id: Id;
  name: string;
  email: string;
  college: College;
  badges: Badge[];
  points: number;
  tasks?: Task[]; // this should be a subcollection of user tasks
  questChallenges?: SubscribedQuestChallenge[]; // this should be a subcollection of user quest challenges

  // icon: TODO
}

export const exampleUser: User = {
  id: exampleId,
  name: 'johndoe0',
  email: 'john.doe@example.com',
  college: exampleCollege,
  badges: [exampleBadge],
  points: 1000
};