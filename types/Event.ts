// Event template for UNSW Quest
import { exampleUserId, UserId } from "./UserId";
import { exampleReward, Reward } from "./Reward";
import { exampleTag, Tag } from "./Tag";

export interface Event {
  title: string;
  description: string;
  location: string;
  date: Date;
  members: UserId[];
  tags: Tag[];
  rewards: Reward[];
}

export const exampleEvent: Event = {
  title: "Example Event",
  description: "Description of example event",
  location: "Location of event",
  date: new Date(),
  members: [exampleUserId],
  tags: [exampleTag],
  rewards: [exampleReward],
}