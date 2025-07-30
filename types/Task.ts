// Task template for UNSW Quest

import { Timestamp } from 'firebase/firestore';
import { Tag } from './Tag';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: Timestamp;
  tags: Tag[];
  badges?: string[];
  points?: number;
  complete?: boolean;
  completedDate?: Timestamp;
  shared?: boolean;
  participants?: string[];
  ownerId?: string;
}

export const exampleTask: Task = {
  id: 'example-task-1',
  title: 'Example Task',
  description: 'This is an example task description.',
  dueDate: Timestamp.fromDate(new Date('2023-12-31')),
  complete: false,
  tags: ['Quest Challenge', 'O-Week'],
};
