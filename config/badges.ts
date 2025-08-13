// Badge Configuration
// Achievement badges with configurable icons and colors

export enum BadgeType {
  // Achievement milestones
  FirstSteps = 'First Steps',
  GoldenChild = 'Golden Child',
  RisingStar = 'Rising Star',
  QuestMaster = 'Quest Master',
  Champion = 'Champion',
  LegendaryStatus = 'Legendary Status',

  // Social badges
  SocialButterfly = 'Social Butterfly',
  TeamPlayerExtraordinaire = 'Team Player Extraordinaire',
  WisdomWhisperer = 'Wisdom Whisperer',
  LeadershipLegend = 'Leadership Legend',
  NetworkingNinja = 'Networking Ninja',

  // Academic badges
  BrainiacBoss = 'Brainiac Boss',
  ResearchRockstar = 'Research Rockstar',
  LightningLearner = 'Lightning Learner',
  PuzzleMaster = 'Puzzle Master',

  // Activity badges
  ChristopherColombo = 'Christopher Colombo',
  EarlyBirdSpecial = 'Early Bird Special',
  NightOwlExpert = 'Night Owl Expert',
  ConsistencyChampion = 'Consistency Champion',
  InnovationIcon = 'Innovation Icon',
  StreakStarter = 'Streak Starter',

  // Special badges
  EventMaestro = 'Event Maestro',
  HelpingHandHero = 'Helping Hand Hero',
  ContributionConnoisseur = 'Contribution Connoisseur',
  VolunteerVirtuoso = 'Volunteer Virtuoso',
}

// Badge configuration with icons and colors
export const BADGE_CONFIG: Record<BadgeType, { icon: string; color: string }> = {
  // Achievement milestones
  [BadgeType.FirstSteps]: { icon: 'footprints', color: '#4ECDC4' },
  [BadgeType.GoldenChild]: { icon: 'crown', color: '#FFD700' },
  [BadgeType.RisingStar]: { icon: 'trending-up', color: '#74B9FF' },
  [BadgeType.QuestMaster]: { icon: 'trophy', color: '#FFD93D' },
  [BadgeType.Champion]: { icon: 'award', color: '#FF6B6B' },
  [BadgeType.LegendaryStatus]: { icon: 'star', color: '#E17055' },

  // Social badges
  [BadgeType.SocialButterfly]: { icon: 'users', color: '#FD79A8' },
  [BadgeType.TeamPlayerExtraordinaire]: { icon: 'users-2', color: '#6C5CE7' },
  [BadgeType.WisdomWhisperer]: { icon: 'lightbulb', color: '#FDCB6E' },
  [BadgeType.LeadershipLegend]: { icon: 'flag', color: '#E17055' },
  [BadgeType.NetworkingNinja]: { icon: 'link', color: '#74B9FF' },

  // Academic badges
  [BadgeType.BrainiacBoss]: { icon: 'graduation-cap', color: '#00B894' },
  [BadgeType.ResearchRockstar]: { icon: 'search', color: '#6C5CE7' },
  [BadgeType.LightningLearner]: { icon: 'zap', color: '#A29BFE' },
  [BadgeType.PuzzleMaster]: { icon: 'puzzle', color: '#0984E3' },

  // Activity badges
  [BadgeType.ChristopherColombo]: { icon: 'compass', color: '#8B4513' },
  [BadgeType.EarlyBirdSpecial]: { icon: 'sunrise', color: '#FFEAA7' },
  [BadgeType.NightOwlExpert]: { icon: 'moon', color: '#B19CD9' },
  [BadgeType.ConsistencyChampion]: { icon: 'calendar-check', color: '#00CEC9' },
  [BadgeType.InnovationIcon]: { icon: 'lightbulb', color: '#81ECEC' },
  [BadgeType.StreakStarter]: { icon: 'flame', color: '#FF6B35' },

  // Special badges
  [BadgeType.EventMaestro]: { icon: 'calendar-plus', color: '#DDA0DD' },
  [BadgeType.HelpingHandHero]: { icon: 'hand-helping', color: '#96CEB4' },
  [BadgeType.ContributionConnoisseur]: { icon: 'heart', color: '#FF7675' },
  [BadgeType.VolunteerVirtuoso]: { icon: 'hand-heart', color: '#55A3FF' },
};

export const getAllBadgeTypes = (): BadgeType[] => {
  return Object.values(BadgeType);
};
