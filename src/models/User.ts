export interface User {
    id: string;
    name: string;
    description: string;
    avatar?: string;
    totalXP: number;
    level: number;
    currentStreak: number;
    longestStreak: number;
    achievements: Achievement[];
    joinDate: string;
    lastActiveDate: string;
}

export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    unlockedAt?: string;
    isUnlocked: boolean;
}

export const LEVEL_TITLES: { [key: number]: string } = {
    1: 'Seedling Starter',
    5: 'Sprout Enthusiast',
    10: 'Bloom Buddy',
    15: 'Garden Guardian',
    20: 'Plant Parent Pro',
    25: 'Botanical Expert',
    30: 'Garden Master',
    40: 'Flora Legend',
    50: 'Nature\'s Champion',
};

export const getLevelTitle = (level: number): string => {
    const levels = Object.keys(LEVEL_TITLES)
        .map(Number)
        .sort((a, b) => b - a);

    for (const lvl of levels) {
        if (level >= lvl) {
            return LEVEL_TITLES[lvl];
        }
    }

    return LEVEL_TITLES[1];
};

export const calculateLevel = (xp: number): number => {
    return Math.floor(Math.sqrt(xp / 100)) + 1;
};

export const getXPForNextLevel = (currentLevel: number): number => {
    return Math.pow(currentLevel, 2) * 100;
};

export const getXPProgress = (currentXP: number): { current: number; next: number; progress: number } => {
    const level = calculateLevel(currentXP);
    const currentLevelXP = Math.pow(level - 1, 2) * 100;
    const nextLevelXP = Math.pow(level, 2) * 100;
    const progress = ((currentXP - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100;

    return {
        current: currentXP - currentLevelXP,
        next: nextLevelXP - currentLevelXP,
        progress: Math.min(progress, 100),
    };
};
