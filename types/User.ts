// User template for UNSW Quest

import { College, exampleCollege } from "./College";
import { exampleId, Id } from "./Id";
import { exampleReward, Reward } from "./Reward";

export interface User {
  id: Id;
  name: string;
  email: string;
  avatar: string;
  college: College;
  rewards: Reward[];
  points: number;
  join_date: Date;
  // icon: TODO
}

export const exampleUser: User = {
  id: exampleId,
  name: 'tempUser',
  email: 'z1234567@unsw.edu.au',
  avatar: '',
  college: exampleCollege,
  points: 1000,
  join_date: new Date('2025-11-01'),
  rewards: [
    {
        icon: 1,
        value: 'Welcome Reward'
    },
    {
        icon: 2,
        value: 'Destinction Reward'
    },
    {
        icon: 3,
        value: 'Clean Reward'
    },
    {
        icon: 4,
        value: 'QuestMate Reward'
    },
    {
        icon: 5,
        value: 'Random Reward'
    },
    ]
};