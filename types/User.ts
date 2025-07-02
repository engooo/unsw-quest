// User template for UNSW Quest

import { College, exampleCollege } from "./College";
import { exampleReward, Reward } from "./Reward";
import { exampleTaskId, TaskId } from "./TaskId";
import { EventId, exampleEventId } from "./EventId";

export interface User {
  name: string;
  email: string;
  avatar?: string;
  college: College;
  rewards: Reward[];
  points: number;
  join_date: Date;
  tasks: TaskId[];
  events: EventId[];
  avatarUrl?:  string
}

export const exampleUser: User = {
  name: 'johndoe0',
  email: 'john.doe@example.com',
  college: exampleCollege,
  rewards: [exampleReward],
  points: 1000,
  join_date: new Date(),
  tasks: [exampleTaskId],
  events: [exampleEventId],
};