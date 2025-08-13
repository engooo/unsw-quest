// Task template for UNSW Quest

import { Timestamp } from 'firebase/firestore';
import { Badge } from './Badge';
import { Tag } from './Tag';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: Timestamp;
  tags: Tag[];
  badges?: Badge[];
  points?: number;
  complete?: boolean;
  completedDate?: Timestamp;
  shared?: boolean;
  participants?: string[];
  ownerId?: string;
}
