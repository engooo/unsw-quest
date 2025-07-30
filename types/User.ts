// User template for UNSW Quest

import { Task } from 'react-native';
import { Badge } from './Badge';
import { College } from './College';
import { SubscribedQuestChallenge } from './QuestChallenge';
import { Timestamp } from 'firebase/firestore';

export interface User {
  id: string;
  name: string;
  email: string;
  college: College;
  badges?: Badge[];
  points: number;
  tasks?: Task[]; // this should be a subcollection of user tasks
  questChallenges?: SubscribedQuestChallenge[]; // this should be a subcollection of user quest challenges
  join_date: Timestamp;
  avatarUrl?: string;
  events?: string[];
  visited?: string[];
  currentStreak?: number;
  streakGoal?: number;
}
