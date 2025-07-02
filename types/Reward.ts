// Reward template for UNSW Quest

// TODO: revisit this interface
export interface Reward {
  icon: React.ReactNode | number; // Number is just placeholder until we create badges
  value: string;
}

export const exampleReward: Reward = {
  icon: 1,
  value: 'Example Reward'
}