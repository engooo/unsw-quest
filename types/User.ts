// User template for UNSW Quest

import { College, exampleCollege } from "./College";
import { exampleId, Id } from "./Id";
import { exampleReward, Reward } from "./Reward";

export interface User {
  id: Id;
  password: string; // Hashed string. Unsure if this should be stored here
  name: string;
  email: string;
  college: College;
  rewards: Reward[];
  points: number;
  // icon: TODO
}

export const exampleUser: User = {
  id: exampleId,
  password: 'QVbRVTtlbwdivKDRE2i60pEdWL32',
  name: 'johndoe0',
  email: 'john.doe@example.com',
  college: exampleCollege,
  rewards: [exampleReward],
  points: 1000
};