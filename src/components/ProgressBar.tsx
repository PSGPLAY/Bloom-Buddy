import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography } from '../theme';
import { getXPProgress } from '../models/User';

interface ProgressBarProps {
    currentXP: number;
    level: number;
    showDetails?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
    currentXP,
    level,
    showDetails = true,
}) => {
    const { current, next, progress } = getXPProgress(currentXP);

    return (
        <View style={styles.container}>
            {showDetails && (
                <View style={styles.header}>
                    <Text style={styles.levelText}>Level {level}</Text>
                    <Text style={styles.xpText}>
                        {Math.floor(current)} / {next} XP
                    </Text>
                </View>
            )}
            <View style={styles.progressBarContainer}>
                <View style={styles.progressBarBackground}>
                    <View
                        style={[
                            styles.progressBarFill,
                            { width: `${progress}%` },
                        ]}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    levelText: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
    },
    xpText: {
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.medium,
        color: colors.textSecondary,
    },
    progressBarContainer: {
        width: '100%',
    },
    progressBarBackground: {
        width: '100%',
        height: 12,
        backgroundColor: colors.gray200,
        borderRadius: 6,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: colors.primary,
        borderRadius: 6,
    },
});
