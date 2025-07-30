// Event template for UNSW Quest
import { exampleUserId, UserId } from "./UserId";
import { exampleTag, Tag } from "./Tag";

export interface Event {
  title: string;
  description: string;
  location: string;
  date: Date;
  members: UserId[];
  tags: Tag[];
  reward: number;
}

export const exampleEvent: Event = {
  title: "Example Event",
  description: "Description of example event",
  location: "Location of event",
  date: new Date(),
  members: [exampleUserId],
  tags: [exampleTag],
  reward: 350,
}
