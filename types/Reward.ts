// Reward template for UNSW Quest

// TODO: revisit this interface
export interface Reward {
  icon: React.ReactNode | number;
  value: number | string;
}

export const exampleReward: Reward = {
  icon: 1,
  value: 'Example Reward'
}