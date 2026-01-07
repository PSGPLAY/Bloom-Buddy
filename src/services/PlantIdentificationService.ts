import axios from 'axios';

// NOTE: You'll need to sign up for a free API key at https://plant.id
// For now, using a placeholder. Replace with your actual API key.
const PLANT_ID_API_KEY = 'YOUR_PLANT_ID_API_KEY_HERE';
const PLANT_ID_API_URL = 'https://api.plant.id/v2/identify';

export interface PlantIdentificationResult {
    name: string;
    species: string;
    confidence: number;
    careInstructions: {
        watering: string;
        sunlight: string;
        fertilizer: string;
    };
    waterRequirement: number;
    sunlightRequirement: number;
    fertilizerRequirement: number;
}

export const identifyPlant = async (imageBase64: string): Promise<PlantIdentificationResult> => {
    try {
        // If API key is not set, return mock data for testing
        if (PLANT_ID_API_KEY === 'YOUR_PLANT_ID_API_KEY_HERE') {
            console.warn('Plant.id API key not set. Using mock data.');
            return getMockPlantData();
        }

        const response = await axios.post(
            PLANT_ID_API_URL,
            {
                images: [imageBase64],
                modifiers: ['crops_fast', 'similar_images'],
                plant_details: [
                    'common_names',
                    'taxonomy',
                    'url',
                    'wiki_description',
                    'watering',
                ],
            },
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Api-Key': PLANT_ID_API_KEY,
                },
            }
        );

        const suggestion = response.data.suggestions[0];

        return {
            name: suggestion.plant_details.common_names?.[0] || suggestion.plant_name,
            species: suggestion.plant_name,
            confidence: suggestion.probability * 100,
            careInstructions: {
                watering: suggestion.plant_details.watering?.description || 'Water regularly',
                sunlight: 'Provide adequate sunlight based on plant type',
                fertilizer: 'Fertilize monthly during growing season',
            },
            waterRequirement: parseWateringRequirement(suggestion.plant_details.watering),
            sunlightRequirement: 70, // Default, could be enhanced with more API data
            fertilizerRequirement: 50, // Default
        };
    } catch (error) {
        console.error('Error identifying plant:', error);
        // Return mock data on error
        return getMockPlantData();
    }
};

const parseWateringRequirement = (watering: any): number => {
    if (!watering) return 60;

    const description = watering.description?.toLowerCase() || '';

    if (description.includes('frequently') || description.includes('daily')) {
        return 90;
    } else if (description.includes('regularly') || description.includes('weekly')) {
        return 70;
    } else if (description.includes('occasionally') || description.includes('bi-weekly')) {
        return 50;
    } else if (description.includes('rarely') || description.includes('monthly')) {
        return 30;
    }

    return 60;
};

// Mock data for testing without API key
const getMockPlantData = (): PlantIdentificationResult => {
    const mockPlants = [
        {
            name: 'Golden Barrel Cactus',
            species: 'Echinocactus grusonii',
            confidence: 92.5,
            careInstructions: {
                watering: 'Water sparingly, allow soil to dry completely between waterings. Reduce watering in winter.',
                sunlight: 'Requires full sun, at least 6 hours of direct sunlight daily.',
                fertilizer: 'Fertilize monthly during spring and summer with diluted cactus fertilizer.',
            },
            waterRequirement: 30,
            sunlightRequirement: 90,
            fertilizerRequirement: 40,
        },
        {
            name: 'Snake Plant',
            species: 'Sansevieria trifasciata',
            confidence: 88.3,
            careInstructions: {
                watering: 'Water every 2-3 weeks, allowing soil to dry between waterings.',
                sunlight: 'Tolerates low light but prefers indirect bright light.',
                fertilizer: 'Fertilize once a month during growing season.',
            },
            waterRequirement: 40,
            sunlightRequirement: 60,
            fertilizerRequirement: 45,
        },
        {
            name: 'Monstera Deliciosa',
            species: 'Monstera deliciosa',
            confidence: 95.7,
            careInstructions: {
                watering: 'Water when top 2 inches of soil are dry, typically once a week.',
                sunlight: 'Prefers bright, indirect light. Avoid direct sunlight.',
                fertilizer: 'Fertilize monthly during spring and summer.',
            },
            waterRequirement: 70,
            sunlightRequirement: 65,
            fertilizerRequirement: 60,
        },
    ];

    return mockPlants[Math.floor(Math.random() * mockPlants.length)];
};
