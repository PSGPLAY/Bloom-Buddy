export interface Plant {
    id: string;
    name: string; // Species name
    nickname: string; // User's custom name
    species: string;
    photoUri: string;

    // Care requirements (percentage values)
    waterRequirement: number; // How often it needs water (0-100)
    sunlightRequirement: number; // How much sunlight it needs (0-100)
    fertilizerRequirement: number; // How often it needs fertilizer (0-100)

    // Current status (percentage values)
    waterLevel: number; // Current water level (0-100)
    sunlightLevel: number; // Current sunlight level (0-100)
    fertilizerLevel: number; // Current fertilizer level (0-100)

    // Care history
    lastWatered?: string; // ISO date string
    lastFertilized?: string; // ISO date string
    lastSunExposure?: string; // ISO date string

    // Gamification
    xpEarned: number; // Total XP earned from caring for this plant

    // Metadata
    addedDate: string; // ISO date string
    notes?: string;

    // AI identification data
    aiConfidence?: number; // Confidence level of AI identification (0-100)
    careInstructions?: string; // Care instructions from AI
}

export interface PlantCareAction {
    type: 'water' | 'fertilize' | 'sunlight';
    xpReward: number;
    statusIncrease: number; // How much to increase the status level
}

export const CARE_ACTIONS: { [key: string]: PlantCareAction } = {
    water: {
        type: 'water',
        xpReward: 10,
        statusIncrease: 30,
    },
    fertilize: {
        type: 'fertilize',
        xpReward: 15,
        statusIncrease: 25,
    },
    sunlight: {
        type: 'sunlight',
        xpReward: 8,
        statusIncrease: 20,
    },
};

export const ADD_PLANT_XP = 25;

// Helper function to check if plant needs care
export const needsCare = (plant: Plant): boolean => {
    return (
        plant.waterLevel < 30 ||
        plant.sunlightLevel < 30 ||
        plant.fertilizerLevel < 30
    );
};

// Helper function to get plant health status
export const getPlantHealth = (plant: Plant): 'excellent' | 'good' | 'fair' | 'poor' => {
    const avgLevel = (plant.waterLevel + plant.sunlightLevel + plant.fertilizerLevel) / 3;

    if (avgLevel >= 80) return 'excellent';
    if (avgLevel >= 60) return 'good';
    if (avgLevel >= 40) return 'fair';
    return 'poor';
};

// Decay rates (how much status decreases per day)
export const DECAY_RATES = {
    water: 15, // Water level decreases by 15% per day
    sunlight: 10, // Sunlight level decreases by 10% per day
    fertilizer: 5, // Fertilizer level decreases by 5% per day
};
