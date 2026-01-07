import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, Achievement, calculateLevel } from '../models/User';
import { Plant, DECAY_RATES } from '../models/Plant';

const STORAGE_KEYS = {
    USER: '@bloombuddy_user',
    PLANTS: '@bloombuddy_plants',
    ONBOARDING_COMPLETE: '@bloombuddy_onboarding',
};

// User Storage
export const saveUser = async (user: User): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
        console.error('Error saving user:', error);
        throw error;
    }
};

export const getUser = async (): Promise<User | null> => {
    try {
        const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
        if (userData) {
            return JSON.parse(userData);
        }
        return null;
    } catch (error) {
        console.error('Error getting user:', error);
        return null;
    }
};

export const updateUserXP = async (xpGain: number): Promise<User | null> => {
    try {
        const user = await getUser();
        if (!user) return null;

        const newXP = user.totalXP + xpGain;
        const newLevel = calculateLevel(newXP);

        const updatedUser: User = {
            ...user,
            totalXP: newXP,
            level: newLevel,
            lastActiveDate: new Date().toISOString(),
        };

        await saveUser(updatedUser);
        return updatedUser;
    } catch (error) {
        console.error('Error updating user XP:', error);
        return null;
    }
};

export const updateUserStreak = async (): Promise<User | null> => {
    try {
        const user = await getUser();
        if (!user) return null;

        const today = new Date().toDateString();
        const lastActive = new Date(user.lastActiveDate).toDateString();

        let newStreak = user.currentStreak;

        if (today !== lastActive) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            const yesterdayStr = yesterday.toDateString();

            if (lastActive === yesterdayStr) {
                // Consecutive day
                newStreak += 1;
            } else {
                // Streak broken
                newStreak = 1;
            }
        }

        const updatedUser: User = {
            ...user,
            currentStreak: newStreak,
            longestStreak: Math.max(newStreak, user.longestStreak),
            lastActiveDate: new Date().toISOString(),
        };

        await saveUser(updatedUser);
        return updatedUser;
    } catch (error) {
        console.error('Error updating user streak:', error);
        return null;
    }
};

// Plant Storage
export const savePlants = async (plants: Plant[]): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.PLANTS, JSON.stringify(plants));
    } catch (error) {
        console.error('Error saving plants:', error);
        throw error;
    }
};

export const getPlants = async (): Promise<Plant[]> => {
    try {
        const plantsData = await AsyncStorage.getItem(STORAGE_KEYS.PLANTS);
        if (plantsData) {
            const plants: Plant[] = JSON.parse(plantsData);
            // Apply decay to plant status
            return plants.map(applyDecay);
        }
        return [];
    } catch (error) {
        console.error('Error getting plants:', error);
        return [];
    }
};

export const addPlant = async (plant: Plant): Promise<Plant[]> => {
    try {
        const plants = await getPlants();
        plants.push(plant);
        await savePlants(plants);
        return plants;
    } catch (error) {
        console.error('Error adding plant:', error);
        throw error;
    }
};

export const updatePlant = async (plantId: string, updates: Partial<Plant>): Promise<Plant[]> => {
    try {
        const plants = await getPlants();
        const updatedPlants = plants.map(plant =>
            plant.id === plantId ? { ...plant, ...updates } : plant
        );
        await savePlants(updatedPlants);
        return updatedPlants;
    } catch (error) {
        console.error('Error updating plant:', error);
        throw error;
    }
};

export const deletePlant = async (plantId: string): Promise<Plant[]> => {
    try {
        const plants = await getPlants();
        const filteredPlants = plants.filter(plant => plant.id !== plantId);
        await savePlants(filteredPlants);
        return filteredPlants;
    } catch (error) {
        console.error('Error deleting plant:', error);
        throw error;
    }
};

// Apply decay to plant status based on time passed
const applyDecay = (plant: Plant): Plant => {
    const now = new Date();

    // Calculate days since last watered
    const lastWatered = plant.lastWatered ? new Date(plant.lastWatered) : new Date(plant.addedDate);
    const daysSinceWatered = Math.floor((now.getTime() - lastWatered.getTime()) / (1000 * 60 * 60 * 24));

    // Calculate days since last fertilized
    const lastFertilized = plant.lastFertilized ? new Date(plant.lastFertilized) : new Date(plant.addedDate);
    const daysSinceFertilized = Math.floor((now.getTime() - lastFertilized.getTime()) / (1000 * 60 * 60 * 24));

    // Calculate days since last sun exposure
    const lastSunExposure = plant.lastSunExposure ? new Date(plant.lastSunExposure) : new Date(plant.addedDate);
    const daysSinceSun = Math.floor((now.getTime() - lastSunExposure.getTime()) / (1000 * 60 * 60 * 24));

    // Apply decay
    const newWaterLevel = Math.max(0, plant.waterLevel - (daysSinceWatered * DECAY_RATES.water));
    const newSunlightLevel = Math.max(0, plant.sunlightLevel - (daysSinceSun * DECAY_RATES.sunlight));
    const newFertilizerLevel = Math.max(0, plant.fertilizerLevel - (daysSinceFertilized * DECAY_RATES.fertilizer));

    return {
        ...plant,
        waterLevel: newWaterLevel,
        sunlightLevel: newSunlightLevel,
        fertilizerLevel: newFertilizerLevel,
    };
};

// Onboarding
export const setOnboardingComplete = async (): Promise<void> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, 'true');
    } catch (error) {
        console.error('Error setting onboarding complete:', error);
    }
};

export const isOnboardingComplete = async (): Promise<boolean> => {
    try {
        const value = await AsyncStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
        return value === 'true';
    } catch (error) {
        console.error('Error checking onboarding status:', error);
        return false;
    }
};

// Clear all data (for testing)
export const clearAllData = async (): Promise<void> => {
    try {
        await AsyncStorage.multiRemove([
            STORAGE_KEYS.USER,
            STORAGE_KEYS.PLANTS,
            STORAGE_KEYS.ONBOARDING_COMPLETE,
        ]);
    } catch (error) {
        console.error('Error clearing data:', error);
    }
};
