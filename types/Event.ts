// Event template for UNSW Quest
import { College } from './College';
import { Tag } from './Tag';
import { UserId } from './UserId';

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
