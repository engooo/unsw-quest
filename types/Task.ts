// Task template for UNSW Quest

import { Timestamp } from "firebase/firestore";
import { Id } from "./Id"
import { Reward } from "./Reward";
import { exampleTag, Tag } from "./Tag";
import { exampleUser } from "./User";

export interface Task {
  title: string;
  description: string;
  timestamp: Timestamp;
  complete: boolean;
  creator: Id;
  assignees: Id[];
  tags: Tag[]
  reward?: Reward;
  points?: number;
}

export const exampleTask: Task = {
  title: "Example Task",
  description: "Descripyion of example task",
  timestamp: Timestamp.fromDate(new Date()),
  complete: false,
  creator: exampleUser.id,
  assignees: [],
  tags: [exampleTag],
  reward: undefined,
  points: 100
}