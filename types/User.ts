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
  // icon: TODO
}

export const exampleUser: User = {
  id: exampleId,
  name: 'johndoe0',
  email: 'john.doe@example.com',
  avatar: '',
  college: exampleCollege,
  points: 1000,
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