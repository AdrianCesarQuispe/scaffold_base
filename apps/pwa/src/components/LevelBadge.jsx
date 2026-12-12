import React from 'react';
import { LEVELS } from '../data/burgers.js';

export function LevelBadge({ level }) {
  const l = LEVELS[level];
  return <span className={`level-badge level-${l.tone}`}>{l.label}</span>;
}
