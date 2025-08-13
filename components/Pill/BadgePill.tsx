import { BADGE_CONFIG } from '@/config/badges';
import React from 'react';
import Pill from './Pill';

interface BadgePillProps {
  badge: string;
  size?: 'small' | 'medium' | 'large';
}

const BadgePill: React.FC<BadgePillProps> = ({ badge, size = 'medium' }) => {
  return <Pill label={badge} type="badge" size={size} badgeConfig={BADGE_CONFIG} />;
};

export default BadgePill;
