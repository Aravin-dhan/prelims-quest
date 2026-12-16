export const XP_VALUES = {
  CORRECT_ANSWER: 10,
  ATTEMPT: 2,
  DAILY_QUIZ_COMPLETE: 50,
  MOCK_COMPLETE: 200,
  DAILY_STREAK: 25,
  BADGE_EARNED: 100,
  SQUAD_CHALLENGE: 200,
  ELIMINATION_USED: 1,
  PERFECT_MOCK: 500,
} as const

export const LEVEL_THRESHOLDS = [
  0, 100, 250, 450, 700, 1000, 1350, 1750, 2200, 2700,
  3250, 3850, 4500, 5200, 5950, 6750, 7600, 8500, 9450, 10450,
  11500, 12600, 13750, 14950, 16200, 17500, 18850, 20250, 21700, 23200,
  24750, 26350, 28000, 29700, 31450, 33250, 35100, 37000, 38950, 40950,
  43000, 45100, 47250, 49450, 51700, 54000, 56350, 58750, 61200, 63700,
]

export function calculateLevel(totalXP: number): { level: number; currentXP: number; nextLevelXP: number; progress: number } {
  let level = 1
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (totalXP >= LEVEL_THRESHOLDS[i]) level = i + 2
    else break
  }
  const currentLevelXP = LEVEL_THRESHOLDS[level - 2] || 0
  const nextLevelXP = LEVEL_THRESHOLDS[level - 1] || currentLevelXP + level * 100
  return {
    level,
    currentXP: totalXP - currentLevelXP,
    nextLevelXP: nextLevelXP - currentLevelXP,
    progress: ((totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100,
  }
}

export interface Badge {
  id: string
  name: string
  icon: string
  description: string
  xpReward: number
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythic'
  category: 'accuracy' | 'streak' | 'speed' | 'subject' | 'social' | 'special'
}

export const BADGES: Badge[] = [
  {
    id: 'sharpshooter',
    name: 'Sharpshooter',
    icon: '🎯',
    description: '90%+ accuracy in a single session',
    xpReward: 200,
    rarity: 'rare',
    category: 'accuracy',
  },
  {
    id: 'comeback',
    name: 'Comeback King',
    icon: '🔄',
    description: 'Recover from <40% to >70% in one mock',
    xpReward: 300,
    rarity: 'epic',
    category: 'accuracy',
  },
  {
    id: 'streak_master',
    name: 'Streak Master',
    icon: '🔥',
    description: 'Maintain a 30-day streak',
    xpReward: 500,
    rarity: 'legendary',
    category: 'streak',
  },
  {
    id: 'speed_demon',
    name: 'Speed Demon',
    icon: '⚡',
    description: 'Complete full mock in <100 min with 70%+',
    xpReward: 300,
    rarity: 'epic',
    category: 'speed',
  },
  {
    id: 'elimination_expert',
    name: 'Elimination Expert',
    icon: '🧠',
    description: 'Use elimination 50 times',
    xpReward: 200,
    rarity: 'uncommon',
    category: 'special',
  },
  {
    id: 'night_owl',
    name: 'Night Owl',
    icon: '🦉',
    description: 'Solve 100 questions between 10PM-5AM',
    xpReward: 150,
    rarity: 'uncommon',
    category: 'special',
  },
  {
    id: 'early_bird',
    name: 'Early Bird',
    icon: '🐦',
    description: 'Daily quiz before 8AM for 7 consecutive days',
    xpReward: 150,
    rarity: 'uncommon',
    category: 'streak',
  },
  {
    id: 'csat_crusher',
    name: 'CSAT Crusher',
    icon: '📐',
    description: 'Score 120+ in CSAT mock',
    xpReward: 300,
    rarity: 'rare',
    category: 'subject',
  },
  {
    id: 'polity_pro',
    name: 'Polity Pro',
    icon: '🏛️',
    description: '95%+ in Polity across 5 mocks',
    xpReward: 250,
    rarity: 'rare',
    category: 'subject',
  },
  {
    id: 'economy_expert',
    name: 'Economy Expert',
    icon: '📊',
    description: '90%+ in Economy across 5 mocks',
    xpReward: 250,
    rarity: 'rare',
    category: 'subject',
  },
  {
    id: 'squad_leader',
    name: 'Squad Leader',
    icon: '👑',
    description: 'Lead squad to #1 weekly rank',
    xpReward: 300,
    rarity: 'epic',
    category: 'social',
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    icon: '💎',
    description: '100% accuracy in a full mock',
    xpReward: 1000,
    rarity: 'mythic',
    category: 'accuracy',
  },
]

export const BADGE_BY_ID: Record<string, Badge> = Object.fromEntries(BADGES.map(b => [b.id, b]))

export interface UserStats {
  sessionAccuracy: number
  comebackAchieved: boolean
  currentStreak: number
  mockTime: number
  mockAccuracy: number
  eliminationCount: number
  nightQuestions: number
  earlyBirdStreak: number
  csatScore: number
  polityAvg: number
  economyAvg: number
  squadWeeklyRank: number
  perfectMocks: number
}

export function checkBadges(stats: UserStats, earnedBadges: string[]): Badge[] {
  const newBadges: Badge[] = []

  if (stats.sessionAccuracy >= 90 && !earnedBadges.includes('sharpshooter')) newBadges.push(BADGE_BY_ID.sharpshooter)
  if (stats.comebackAchieved && !earnedBadges.includes('comeback')) newBadges.push(BADGE_BY_ID.comeback)
  if (stats.currentStreak >= 30 && !earnedBadges.includes('streak_master')) newBadges.push(BADGE_BY_ID.streak_master)
  if (stats.mockTime < 100 && stats.mockAccuracy >= 70 && !earnedBadges.includes('speed_demon')) newBadges.push(BADGE_BY_ID.speed_demon)
  if (stats.eliminationCount >= 50 && !earnedBadges.includes('elimination_expert')) newBadges.push(BADGE_BY_ID.elimination_expert)
  if (stats.nightQuestions >= 100 && !earnedBadges.includes('night_owl')) newBadges.push(BADGE_BY_ID.night_owl)
  if (stats.earlyBirdStreak >= 7 && !earnedBadges.includes('early_bird')) newBadges.push(BADGE_BY_ID.early_bird)
  if (stats.csatScore >= 120 && !earnedBadges.includes('csat_crusher')) newBadges.push(BADGE_BY_ID.csat_crusher)
  if (stats.polityAvg >= 95 && !earnedBadges.includes('polity_pro')) newBadges.push(BADGE_BY_ID.polity_pro)
  if (stats.economyAvg >= 90 && !earnedBadges.includes('economy_expert')) newBadges.push(BADGE_BY_ID.economy_expert)
  if (stats.squadWeeklyRank === 1 && !earnedBadges.includes('squad_leader')) newBadges.push(BADGE_BY_ID.squad_leader)
  if (stats.perfectMocks > 0 && !earnedBadges.includes('perfectionist')) newBadges.push(BADGE_BY_ID.perfectionist)

  return newBadges
}

export function calculateNegativeCost(wrong: number): number {
  return wrong * 0.66
}

export function calculateAccuracy(correct: number, attempted: number): number {
  if (attempted === 0) return 0
  return Math.round((correct / attempted) * 100)
}

export function calculateNetScore(correct: number, wrong: number): number {
  return correct * 2 - wrong * 0.66
}

export function getSubjectColor(subject: string): string {
  const colors: Record<string, string> = {
    polity: 'from-blue-500 to-blue-600',
    economy: 'from-green-500 to-green-600',
    environment: 'from-emerald-500 to-emerald-600',
    scitech: 'from-purple-500 to-purple-600',
    history: 'from-amber-500 to-amber-600',
    geography: 'from-orange-500 to-orange-600',
    ca: 'from-pink-500 to-pink-600',
    csat: 'from-slate-500 to-slate-600',
  }
  return colors[subject] || 'from-gray-500 to-gray-600'
}

export function getSubjectIcon(subject: string): string {
  const icons: Record<string, string> = {
    polity: '🏛️',
    economy: '📊',
    environment: '🌿',
    scitech: '🔬',
    history: '📜',
    geography: '🌍',
    ca: '📰',
    csat: '📐',
  }
  return icons[subject] || '📚'
}