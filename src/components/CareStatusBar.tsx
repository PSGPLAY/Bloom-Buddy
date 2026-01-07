import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../theme';

interface CareStatusBarProps {
    label: string;
    level: number; // 0-100
    color: string;
    icon?: string;
}

export const CareStatusBar: React.FC<CareStatusBarProps> = ({
    label,
    level,
    color,
    icon,
}) => {
    const getStatusColor = () => {
        if (level >= 70) return colors.success;
        if (level >= 40) return colors.warning;
        return colors.danger;
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.label}>
                    {icon && `${icon} `}{label}
                </Text>
                <Text style={styles.percentage}>{Math.round(level)}%</Text>
            </View>
            <View style={styles.barContainer}>
                <View style={styles.barBackground}>
                    <View
                        style={[
                            styles.barFill,
                            {
                                width: `${Math.min(level, 100)}%`,
                                backgroundColor: getStatusColor(),
                            },
                        ]}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: spacing.sm,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    label: {
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.medium,
        color: colors.textPrimary,
    },
    percentage: {
        fontSize: typography.fontSize.sm,
        fontWeight: typography.fontWeight.semibold,
        color: colors.textSecondary,
    },
    barContainer: {
        width: '100%',
    },
    barBackground: {
        width: '100%',
        height: 8,
        backgroundColor: colors.gray200,
        borderRadius: 4,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        borderRadius: 4,
    },
});
