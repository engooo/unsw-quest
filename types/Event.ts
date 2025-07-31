// Event template for UNSW Quest
import { exampleUserId, UserId } from './UserId';
import { exampleTag, Tag } from './Tag';
import { College, exampleCollege } from './College';

export interface Event {
  id?: string;
  title: string;
  description: string;
  location: string;
  date: Date;
  members: UserId[];
  tags: Tag[];
  reward: number;
  college: College;
}

export const exampleEvent: Event = {
  id: 'example-event-id',
  title: 'Example Event',
  description: 'Description of example event',
  location: 'Location of event',
  date: new Date(),
  members: [exampleUserId],
  tags: [exampleTag],
  reward: 350,
  college: exampleCollege,
};
