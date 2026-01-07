import { User, Achievement } from '../models/User';
import { CARE_ACTIONS, ADD_PLANT_XP } from '../models/Plant';
import { updateUserXP, updateUserStreak } from './StorageService';

export interface XPGainEvent {
    amount: number;
    reason: string;
}

export const awardXP = async (
    action: 'water' | 'fertilize' | 'sunlight' | 'addPlant',
    callback?: (event: XPGainEvent) => void
): Promise<User | null> => {
    let xpAmount = 0;
    let reason = '';

    switch (action) {
        case 'water':
            xpAmount = CARE_ACTIONS.water.xpReward;
            reason = 'Watered a plant';
            break;
        case 'fertilize':
            xpAmount = CARE_ACTIONS.fertilize.xpReward;
            reason = 'Fertilized a plant';
            break;
        case 'sunlight':
            xpAmount = CARE_ACTIONS.sunlight.xpReward;
            reason = 'Gave plant sunlight';
            break;
        case 'addPlant':
            xpAmount = ADD_PLANT_XP;
            reason = 'Added a new plant';
            break;
    }

    // Update streak
    await updateUserStreak();

    // Award XP
    const updatedUser = await updateUserXP(xpAmount);

    // Trigger callback for UI animation
    if (callback) {
        callback({ amount: xpAmount, reason });
    }

    return updatedUser;
};

// Predefined achievements
export const ACHIEVEMENTS: Achievement[] = [
    {
        id: 'first_plant',
        title: 'First Sprout',
        description: 'Add your first plant',
        icon: '🌱',
        isUnlocked: false,
    },
    {
        id: 'five_plants',
        title: 'Growing Collection',
        description: 'Add 5 plants to your garden',
        icon: '🌿',
        isUnlocked: false,
    },
    {
        id: 'ten_plants',
        title: 'Plant Collector',
        description: 'Add 10 plants to your garden',
        icon: '🌳',
        isUnlocked: false,
    },
    {
        id: 'first_water',
        title: 'Hydration Station',
        description: 'Water a plant for the first time',
        icon: '💧',
        isUnlocked: false,
    },
    {
        id: 'streak_7',
        title: 'Week Warrior',
        description: 'Maintain a 7-day care streak',
        icon: '🔥',
        isUnlocked: false,
    },
    {
        id: 'streak_30',
        title: 'Monthly Master',
        description: 'Maintain a 30-day care streak',
        icon: '⭐',
        isUnlocked: false,
    },
    {
        id: 'level_10',
        title: 'Bloom Buddy',
        description: 'Reach level 10',
        icon: '🏆',
        isUnlocked: false,
    },
    {
        id: 'level_25',
        title: 'Botanical Expert',
        description: 'Reach level 25',
        icon: '👑',
        isUnlocked: false,
    },
];

export const checkAchievements = (
    user: User,
    plantCount: number
): Achievement[] => {
    const unlockedAchievements: Achievement[] = [];

    ACHIEVEMENTS.forEach(achievement => {
        let shouldUnlock = false;

        switch (achievement.id) {
            case 'first_plant':
                shouldUnlock = plantCount >= 1;
                break;
            case 'five_plants':
                shouldUnlock = plantCount >= 5;
                break;
            case 'ten_plants':
                shouldUnlock = plantCount >= 10;
                break;
            case 'streak_7':
                shouldUnlock = user.currentStreak >= 7;
                break;
            case 'streak_30':
                shouldUnlock = user.currentStreak >= 30;
                break;
            case 'level_10':
                shouldUnlock = user.level >= 10;
                break;
            case 'level_25':
                shouldUnlock = user.level >= 25;
                break;
        }

        const existingAchievement = user.achievements.find(a => a.id === achievement.id);

        if (shouldUnlock && (!existingAchievement || !existingAchievement.isUnlocked)) {
            unlockedAchievements.push({
                ...achievement,
                isUnlocked: true,
                unlockedAt: new Date().toISOString(),
            });
        }
    });

    return unlockedAchievements;
};
