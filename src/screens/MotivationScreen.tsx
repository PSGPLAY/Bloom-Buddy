import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { colors, typography, spacing } from '../theme';

const TIPS = [
    {
        id: '1',
        emoji: '💧',
        title: 'Watering Wisdom',
        tip: 'Most plants prefer to dry out slightly between waterings. Stick your finger in the soil - if it\'s dry an inch down, it\'s time to water!',
    },
    {
        id: '2',
        emoji: '☀️',
        title: 'Light Matters',
        tip: 'Rotate your plants every week to ensure even growth. All sides should get equal light exposure!',
    },
    {
        id: '3',
        emoji: '🌿',
        title: 'Fertilizer Facts',
        tip: 'During growing season (spring & summer), fertilize monthly. In fall and winter, plants need less nutrients.',
    },
    {
        id: '4',
        emoji: '🍃',
        title: 'Humidity Helper',
        tip: 'Group plants together to create a humid microclimate. They\'ll thank you with lush, healthy growth!',
    },
    {
        id: '5',
        emoji: '✂️',
        title: 'Pruning Pro',
        tip: 'Remove dead or yellowing leaves promptly. This helps your plant focus energy on healthy growth.',
    },
    {
        id: '6',
        emoji: '🪴',
        title: 'Pot Perfect',
        tip: 'Make sure your pots have drainage holes! Sitting in water is the #1 cause of plant death.',
    },
    {
        id: '7',
        emoji: '🌡️',
        title: 'Temperature Tips',
        tip: 'Most houseplants prefer temperatures between 65-75°F (18-24°C). Avoid placing them near drafts or heating vents.',
    },
    {
        id: '8',
        emoji: '🔍',
        title: 'Pest Prevention',
        tip: 'Check your plants regularly for pests. Early detection makes treatment much easier!',
    },
];

const MOTIVATIONS = [
    '🌱 Every plant you care for is a step toward a greener world!',
    '💚 Your dedication to your plants shows your nurturing spirit!',
    '🌿 Plants don\'t just grow - they thrive with your love and care!',
    '✨ You\'re not just a plant parent, you\'re a plant champion!',
    '🌸 Your garden is a reflection of your patience and commitment!',
    '🌳 Small daily actions create big growth over time!',
];

export const MotivationScreen: React.FC = () => {
    const randomMotivation = MOTIVATIONS[Math.floor(Math.random() * MOTIVATIONS.length)];

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            <View style={styles.header}>
                <Text style={styles.title}>Plant Care Tips</Text>
                <Text style={styles.subtitle}>Learn and grow with your plants!</Text>
            </View>

            {/* Daily Motivation */}
            <View style={styles.motivationCard}>
                <Text style={styles.motivationTitle}>💫 Daily Motivation</Text>
                <Text style={styles.motivationText}>{randomMotivation}</Text>
            </View>

            {/* Tips */}
            <View style={styles.tipsSection}>
                {TIPS.map((tip) => (
                    <View key={tip.id} style={styles.tipCard}>
                        <Text style={styles.tipEmoji}>{tip.emoji}</Text>
                        <View style={styles.tipContent}>
                            <Text style={styles.tipTitle}>{tip.title}</Text>
                            <Text style={styles.tipText}>{tip.tip}</Text>
                        </View>
                    </View>
                ))}
            </View>
        </ScrollView>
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
    header: {
        padding: spacing.lg,
        paddingTop: spacing.xl,
    },
    title: {
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
    },
    subtitle: {
        fontSize: typography.fontSize.base,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
    motivationCard: {
        backgroundColor: colors.primary,
        marginHorizontal: spacing.lg,
        marginBottom: spacing.lg,
        padding: spacing.lg,
        borderRadius: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    motivationTitle: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
        marginBottom: spacing.sm,
    },
    motivationText: {
        fontSize: typography.fontSize.base,
        color: colors.white,
        lineHeight: typography.lineHeight.relaxed * typography.fontSize.base,
    },
    tipsSection: {
        paddingHorizontal: spacing.lg,
    },
    tipCard: {
        flexDirection: 'row',
        backgroundColor: colors.cardBackground,
        padding: spacing.md,
        borderRadius: 12,
        marginBottom: spacing.md,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    tipEmoji: {
        fontSize: 32,
        marginRight: spacing.md,
    },
    tipContent: {
        flex: 1,
    },
    tipTitle: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
        marginBottom: spacing.xs,
    },
    tipText: {
        fontSize: typography.fontSize.sm,
        color: colors.textSecondary,
        lineHeight: typography.lineHeight.normal * typography.fontSize.sm,
    },
});
