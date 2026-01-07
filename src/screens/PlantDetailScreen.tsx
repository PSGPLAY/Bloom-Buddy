import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Image,
    TouchableOpacity,
    TextInput,
    Alert,
} from 'react-native';
import { colors, typography, spacing } from '../theme';
import { Plant, CARE_ACTIONS } from '../models/Plant';
import { getPlants, updatePlant, deletePlant } from '../services/StorageService';
import { awardXP } from '../services/GamificationService';
import { CareStatusBar } from '../components/CareStatusBar';
import { XPGainAnimation } from '../components/XPGainAnimation';

interface PlantDetailScreenProps {
    route: any;
    navigation: any;
}

export const PlantDetailScreen: React.FC<PlantDetailScreenProps> = ({
    route,
    navigation,
}) => {
    const { plantId } = route.params;
    const [plant, setPlant] = useState<Plant | null>(null);
    const [isEditingNickname, setIsEditingNickname] = useState(false);
    const [nickname, setNickname] = useState('');
    const [showXPGain, setShowXPGain] = useState(false);
    const [xpAmount, setXpAmount] = useState(0);

    useEffect(() => {
        loadPlant();
    }, [plantId]);

    const loadPlant = async () => {
        const plants = await getPlants();
        const foundPlant = plants.find((p) => p.id === plantId);
        if (foundPlant) {
            setPlant(foundPlant);
            setNickname(foundPlant.nickname);
        }
    };

    const handleCareAction = async (action: 'water' | 'fertilize' | 'sunlight') => {
        if (!plant) return;

        const careAction = CARE_ACTIONS[action];
        const now = new Date().toISOString();

        let updates: Partial<Plant> = {};

        switch (action) {
            case 'water':
                updates = {
                    waterLevel: Math.min(100, plant.waterLevel + careAction.statusIncrease),
                    lastWatered: now,
                };
                break;
            case 'fertilize':
                updates = {
                    fertilizerLevel: Math.min(100, plant.fertilizerLevel + careAction.statusIncrease),
                    lastFertilized: now,
                };
                break;
            case 'sunlight':
                updates = {
                    sunlightLevel: Math.min(100, plant.sunlightLevel + careAction.statusIncrease),
                    lastSunExposure: now,
                };
                break;
        }

        updates.xpEarned = (plant.xpEarned || 0) + careAction.xpReward;

        await updatePlant(plantId, updates);
        await awardXP(action, (event) => {
            setXpAmount(event.amount);
            setShowXPGain(true);
        });

        await loadPlant();
    };

    const handleSaveNickname = async () => {
        if (!plant || !nickname.trim()) return;

        await updatePlant(plantId, { nickname: nickname.trim() });
        setIsEditingNickname(false);
        await loadPlant();
    };

    const handleDelete = () => {
        Alert.alert(
            'Delete Plant',
            `Are you sure you want to remove ${plant?.nickname}?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        await deletePlant(plantId);
                        navigation.goBack();
                    },
                },
            ]
        );
    };

    if (!plant) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Plant Image */}
                <Image
                    source={{ uri: plant.photoUri }}
                    style={styles.image}
                    resizeMode="cover"
                />

                {/* Plant Info */}
                <View style={styles.infoCard}>
                    {isEditingNickname ? (
                        <View style={styles.nicknameEdit}>
                            <TextInput
                                style={styles.nicknameInput}
                                value={nickname}
                                onChangeText={setNickname}
                                autoFocus
                            />
                            <TouchableOpacity
                                style={styles.saveButton}
                                onPress={handleSaveNickname}
                            >
                                <Text style={styles.saveButtonText}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <TouchableOpacity onPress={() => setIsEditingNickname(true)}>
                            <Text style={styles.nickname}>{plant.nickname}</Text>
                            <Text style={styles.editHint}>Tap to edit nickname</Text>
                        </TouchableOpacity>
                    )}

                    <Text style={styles.species}>{plant.name}</Text>
                    <Text style={styles.scientificName}>{plant.species}</Text>

                    {plant.aiConfidence && (
                        <Text style={styles.confidence}>
                            AI Confidence: {Math.round(plant.aiConfidence)}%
                        </Text>
                    )}
                </View>

                {/* Care Status */}
                <View style={styles.careCard}>
                    <Text style={styles.cardTitle}>Care Status</Text>
                    <CareStatusBar
                        label="Water"
                        level={plant.waterLevel}
                        color={colors.waterBlue}
                        icon="💧"
                    />
                    <CareStatusBar
                        label="Sunlight"
                        level={plant.sunlightLevel}
                        color={colors.sunlightYellow}
                        icon="☀️"
                    />
                    <CareStatusBar
                        label="Fertilizer"
                        level={plant.fertilizerLevel}
                        color={colors.fertilizerGreen}
                        icon="🌿"
                    />
                </View>

                {/* Care Actions */}
                <View style={styles.actionsCard}>
                    <Text style={styles.cardTitle}>Care Actions</Text>
                    <View style={styles.actionButtons}>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => handleCareAction('water')}
                        >
                            <Text style={styles.actionIcon}>💧</Text>
                            <Text style={styles.actionText}>Water</Text>
                            <Text style={styles.xpBadge}>+{CARE_ACTIONS.water.xpReward} XP</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => handleCareAction('fertilize')}
                        >
                            <Text style={styles.actionIcon}>🌿</Text>
                            <Text style={styles.actionText}>Fertilize</Text>
                            <Text style={styles.xpBadge}>+{CARE_ACTIONS.fertilize.xpReward} XP</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => handleCareAction('sunlight')}
                        >
                            <Text style={styles.actionIcon}>☀️</Text>
                            <Text style={styles.actionText}>Sunlight</Text>
                            <Text style={styles.xpBadge}>+{CARE_ACTIONS.sunlight.xpReward} XP</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Care Instructions */}
                {plant.careInstructions && (
                    <View style={styles.instructionsCard}>
                        <Text style={styles.cardTitle}>Care Instructions</Text>
                        <Text style={styles.instructions}>{plant.careInstructions}</Text>
                    </View>
                )}

                {/* Stats */}
                <View style={styles.statsCard}>
                    <Text style={styles.cardTitle}>Stats</Text>
                    <View style={styles.statRow}>
                        <Text style={styles.statLabel}>XP Earned:</Text>
                        <Text style={styles.statValue}>{plant.xpEarned || 0} XP</Text>
                    </View>
                    <View style={styles.statRow}>
                        <Text style={styles.statLabel}>Added:</Text>
                        <Text style={styles.statValue}>
                            {new Date(plant.addedDate).toLocaleDateString()}
                        </Text>
                    </View>
                    {plant.lastWatered && (
                        <View style={styles.statRow}>
                            <Text style={styles.statLabel}>Last Watered:</Text>
                            <Text style={styles.statValue}>
                                {new Date(plant.lastWatered).toLocaleDateString()}
                            </Text>
                        </View>
                    )}
                </View>

                {/* Delete Button */}
                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                    <Text style={styles.deleteButtonText}>🗑️ Remove Plant</Text>
                </TouchableOpacity>
            </ScrollView>

            <XPGainAnimation
                amount={xpAmount}
                visible={showXPGain}
                onComplete={() => setShowXPGain(false)}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        paddingBottom: spacing['2xl'],
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
    },
    loadingText: {
        fontSize: typography.fontSize.lg,
        color: colors.textSecondary,
    },
    image: {
        width: '100%',
        height: 300,
        backgroundColor: colors.gray200,
    },
    infoCard: {
        backgroundColor: colors.cardBackground,
        marginHorizontal: spacing.lg,
        marginTop: -spacing.xl,
        padding: spacing.lg,
        borderRadius: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    nickname: {
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
    },
    editHint: {
        fontSize: typography.fontSize.xs,
        color: colors.textLight,
        marginTop: 2,
    },
    nicknameEdit: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    nicknameInput: {
        flex: 1,
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
        borderBottomWidth: 2,
        borderBottomColor: colors.primary,
        paddingVertical: 4,
    },
    saveButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: 8,
    },
    saveButtonText: {
        color: colors.white,
        fontWeight: typography.fontWeight.semibold,
    },
    species: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.medium,
        color: colors.textSecondary,
        marginTop: spacing.sm,
    },
    scientificName: {
        fontSize: typography.fontSize.sm,
        fontStyle: 'italic',
        color: colors.textLight,
        marginTop: 2,
    },
    confidence: {
        fontSize: typography.fontSize.xs,
        color: colors.textLight,
        marginTop: spacing.sm,
    },
    careCard: {
        backgroundColor: colors.cardBackground,
        marginHorizontal: spacing.lg,
        marginTop: spacing.lg,
        padding: spacing.lg,
        borderRadius: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    actionsCard: {
        backgroundColor: colors.cardBackground,
        marginHorizontal: spacing.lg,
        marginTop: spacing.lg,
        padding: spacing.lg,
        borderRadius: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    cardTitle: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
        marginBottom: spacing.md,
    },
    actionButtons: {
        flexDirection: 'row',
        gap: spacing.sm,
    },
    actionButton: {
        flex: 1,
        backgroundColor: colors.backgroundLight,
        padding: spacing.md,
        borderRadius: 12,
        alignItems: 'center',
    },
    actionIcon: {
        fontSize: 32,
        marginBottom: spacing.xs,
    },
    actionText: {
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.semibold,
        color: colors.textPrimary,
        marginBottom: spacing.xs,
    },
    xpBadge: {
        fontSize: typography.fontSize.xs,
        fontWeight: typography.fontWeight.bold,
        color: colors.primary,
    },
    instructionsCard: {
        backgroundColor: colors.cardBackground,
        marginHorizontal: spacing.lg,
        marginTop: spacing.lg,
        padding: spacing.lg,
        borderRadius: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    instructions: {
        fontSize: typography.fontSize.base,
        color: colors.textSecondary,
        lineHeight: typography.lineHeight.relaxed * typography.fontSize.base,
    },
    statsCard: {
        backgroundColor: colors.cardBackground,
        marginHorizontal: spacing.lg,
        marginTop: spacing.lg,
        padding: spacing.lg,
        borderRadius: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: spacing.sm,
    },
    statLabel: {
        fontSize: typography.fontSize.base,
        color: colors.textSecondary,
    },
    statValue: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.semibold,
        color: colors.textPrimary,
    },
    deleteButton: {
        backgroundColor: colors.danger,
        marginHorizontal: spacing.lg,
        marginTop: spacing.lg,
        padding: spacing.md,
        borderRadius: 12,
        alignItems: 'center',
    },
    deleteButtonText: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
    },
});
