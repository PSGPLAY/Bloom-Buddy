import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { Plant, getPlantHealth } from '../models/Plant';
import { colors, typography, spacing } from '../theme';

interface PlantCardProps {
    plant: Plant;
    onPress: () => void;
}

export const PlantCard: React.FC<PlantCardProps> = ({ plant, onPress }) => {
    const health = getPlantHealth(plant);

    const getHealthColor = () => {
        switch (health) {
            case 'excellent':
                return colors.success;
            case 'good':
                return colors.info;
            case 'fair':
                return colors.warning;
            case 'poor':
                return colors.danger;
        }
    };

    const getHealthEmoji = () => {
        switch (health) {
            case 'excellent':
                return '😊';
            case 'good':
                return '🙂';
            case 'fair':
                return '😐';
            case 'poor':
                return '😟';
        }
    };

    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
            <Image
                source={{ uri: plant.photoUri }}
                style={styles.image}
                resizeMode="cover"
            />
            <View style={styles.content}>
                <Text style={styles.nickname} numberOfLines={1}>
                    {plant.nickname}
                </Text>
                <Text style={styles.species} numberOfLines={1}>
                    {plant.name}
                </Text>

                <View style={styles.statusContainer}>
                    <View style={styles.statusItem}>
                        <Text style={styles.statusIcon}>💧</Text>
                        <View style={styles.miniBar}>
                            <View
                                style={[
                                    styles.miniBarFill,
                                    {
                                        width: `${plant.waterLevel}%`,
                                        backgroundColor: colors.waterBlue,
                                    },
                                ]}
                            />
                        </View>
                    </View>

                    <View style={styles.statusItem}>
                        <Text style={styles.statusIcon}>☀️</Text>
                        <View style={styles.miniBar}>
                            <View
                                style={[
                                    styles.miniBarFill,
                                    {
                                        width: `${plant.sunlightLevel}%`,
                                        backgroundColor: colors.sunlightYellow,
                                    },
                                ]}
                            />
                        </View>
                    </View>

                    <View style={styles.statusItem}>
                        <Text style={styles.statusIcon}>🌿</Text>
                        <View style={styles.miniBar}>
                            <View
                                style={[
                                    styles.miniBarFill,
                                    {
                                        width: `${plant.fertilizerLevel}%`,
                                        backgroundColor: colors.fertilizerGreen,
                                    },
                                ]}
                            />
                        </View>
                    </View>
                </View>

                <View style={styles.healthBadge}>
                    <Text style={styles.healthEmoji}>{getHealthEmoji()}</Text>
                    <Text style={[styles.healthText, { color: getHealthColor() }]}>
                        {health.charAt(0).toUpperCase() + health.slice(1)}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        marginHorizontal: spacing.md,
        marginVertical: spacing.sm,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 180,
        backgroundColor: colors.gray200,
    },
    content: {
        padding: spacing.md,
    },
    nickname: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
        marginBottom: 4,
    },
    species: {
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.regular,
        color: colors.textSecondary,
        marginBottom: spacing.md,
    },
    statusContainer: {
        marginBottom: spacing.sm,
    },
    statusItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    statusIcon: {
        fontSize: 16,
        marginRight: 8,
    },
    miniBar: {
        flex: 1,
        height: 6,
        backgroundColor: colors.gray200,
        borderRadius: 3,
        overflow: 'hidden',
    },
    miniBarFill: {
        height: '100%',
        borderRadius: 3,
    },
    healthBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: spacing.sm,
        paddingVertical: 4,
        backgroundColor: colors.backgroundLight,
        borderRadius: 12,
    },
    healthEmoji: {
        fontSize: 14,
        marginRight: 4,
    },
    healthText: {
        fontSize: typography.fontSize.xs,
        fontWeight: typography.fontWeight.semibold,
    },
});
