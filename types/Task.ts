// Task template for UNSW Quest

import { exampleUserId, UserId } from "./UserId"
import { Reward } from "./Reward";
import { exampleTag, Tag } from "./Tag";

export interface Task {
  title: string;
  description: string;
  timestamp: Date;
  complete: boolean;
  creator: UserId;
  members: UserId[];
  tags: Tag[]
  reward?: Reward;
  points?: number;
}

export const exampleTask: Task = {
  title: "Example Task",
  description: "Description of example task",
  timestamp: new Date(),
  complete: false,
  creator: exampleUserId,
  members: [exampleUserId],
  tags: [exampleTag],
  reward: undefined,
  points: 100
}