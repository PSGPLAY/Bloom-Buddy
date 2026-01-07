import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors, typography, spacing } from '../theme';
import { User, getLevelTitle, Achievement } from '../models/User';
import { getUser, saveUser, getPlants, clearAllData, setOnboardingComplete } from '../services/StorageService';
import { ProgressBar } from '../components/ProgressBar';
import { ACHIEVEMENTS, checkAchievements } from '../services/GamificationService';

interface ProfileScreenProps {
    navigation: any;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
    const [user, setUser] = useState<User | null>(null);
    const [plantCount, setPlantCount] = useState(0);
    const [isEditingName, setIsEditingName] = useState(false);
    const [isEditingDescription, setIsEditingDescription] = useState(false);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    useFocusEffect(
        React.useCallback(() => {
            loadData();
        }, [])
    );

    const loadData = async () => {
        const userData = await getUser();
        const plants = await getPlants();

        if (userData) {
            setUser(userData);
            setName(userData.name);
            setDescription(userData.description);
            setPlantCount(plants.length);

            // Check for new achievements
            const newAchievements = checkAchievements(userData, plants.length);
            if (newAchievements.length > 0) {
                const updatedAchievements = [...userData.achievements];
                newAchievements.forEach(newAch => {
                    const existingIndex = updatedAchievements.findIndex(a => a.id === newAch.id);
                    if (existingIndex >= 0) {
                        updatedAchievements[existingIndex] = newAch;
                    } else {
                        updatedAchievements.push(newAch);
                    }
                });

                const updatedUser = { ...userData, achievements: updatedAchievements };
                await saveUser(updatedUser);
                setUser(updatedUser);
            }
        }
    };

    const handleSaveName = async () => {
        if (!user || !name.trim()) return;
        const updatedUser = { ...user, name: name.trim() };
        await saveUser(updatedUser);
        setUser(updatedUser);
        setIsEditingName(false);
    };

    const handleSaveDescription = async () => {
        if (!user) return;
        const updatedUser = { ...user, description: description.trim() };
        await saveUser(updatedUser);
        setUser(updatedUser);
        setIsEditingDescription(false);
    };

    const handleResetData = () => {
        Alert.alert(
            'Reset All Data',
            'Are you sure you want to delete all your data? This cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Reset',
                    style: 'destructive',
                    onPress: async () => {
                        await clearAllData();
                        // Restart the app by navigating to onboarding
                        navigation.reset({
                            index: 0,
                            routes: [{ name: 'Onboarding' }],
                        });
                    },
                },
            ]
        );
    };

    if (!user) {
        return (
            <View style={styles.loadingContainer}>
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    }

    const daysActive = Math.floor(
        (new Date().getTime() - new Date(user.joinDate).getTime()) / (1000 * 60 * 60 * 24)
    );

    const unlockedAchievements = user.achievements.filter(a => a.isUnlocked);
    const allAchievements = ACHIEVEMENTS.map(ach => {
        const userAch = user.achievements.find(a => a.id === ach.id);
        return userAch || ach;
    });

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent}>
            {/* Profile Header */}
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarEmoji}>👤</Text>
                </View>

                {isEditingName ? (
                    <View style={styles.nameEdit}>
                        <TextInput
                            style={styles.nameInput}
                            value={name}
                            onChangeText={setName}
                            autoFocus
                        />
                        <TouchableOpacity style={styles.saveButton} onPress={handleSaveName}>
                            <Text style={styles.saveButtonText}>Save</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity onPress={() => setIsEditingName(true)}>
                        <Text style={styles.name}>{user.name}</Text>
                        <Text style={styles.editHint}>Tap to edit</Text>
                    </TouchableOpacity>
                )}

                {isEditingDescription ? (
                    <View style={styles.descriptionEdit}>
                        <TextInput
                            style={styles.descriptionInput}
                            value={description}
                            onChangeText={setDescription}
                            multiline
                            autoFocus
                        />
                        <TouchableOpacity style={styles.saveButton} onPress={handleSaveDescription}>
                            <Text style={styles.saveButtonText}>Save</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <TouchableOpacity onPress={() => setIsEditingDescription(true)}>
                        <Text style={styles.description}>{user.description}</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* Progress Card */}
            <View style={styles.progressCard}>
                <Text style={styles.levelTitle}>{getLevelTitle(user.level)}</Text>
                <ProgressBar currentXP={user.totalXP} level={user.level} />
            </View>

            {/* Stats */}
            <View style={styles.statsCard}>
                <Text style={styles.cardTitle}>Statistics</Text>

                <View style={styles.statRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{plantCount}</Text>
                        <Text style={styles.statLabel}>Plants</Text>
                    </View>

                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{user.currentStreak}</Text>
                        <Text style={styles.statLabel}>Current Streak</Text>
                    </View>

                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{user.longestStreak}</Text>
                        <Text style={styles.statLabel}>Longest Streak</Text>
                    </View>
                </View>

                <View style={styles.statRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{user.totalXP}</Text>
                        <Text style={styles.statLabel}>Total XP</Text>
                    </View>

                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{daysActive}</Text>
                        <Text style={styles.statLabel}>Days Active</Text>
                    </View>

                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{unlockedAchievements.length}</Text>
                        <Text style={styles.statLabel}>Achievements</Text>
                    </View>
                </View>
            </View>

            {/* Achievements */}
            <View style={styles.achievementsCard}>
                <Text style={styles.cardTitle}>
                    Achievements ({unlockedAchievements.length}/{allAchievements.length})
                </Text>

                <View style={styles.achievementsGrid}>
                    {allAchievements.map((achievement) => (
                        <View
                            key={achievement.id}
                            style={[
                                styles.achievementBadge,
                                !achievement.isUnlocked && styles.achievementLocked,
                            ]}
                        >
                            <Text style={styles.achievementIcon}>{achievement.icon}</Text>
                            <Text style={styles.achievementTitle} numberOfLines={1}>
                                {achievement.title}
                            </Text>
                            {achievement.isUnlocked && (
                                <Text style={styles.achievementCheck}>✓</Text>
                            )}
                        </View>
                    ))}
                </View>
            </View>

            {/* Settings */}
            <View style={styles.settingsCard}>
                <Text style={styles.cardTitle}>Settings</Text>

                <TouchableOpacity style={styles.settingItem} onPress={handleResetData}>
                    <Text style={styles.settingText}>🗑️ Reset All Data</Text>
                </TouchableOpacity>
            </View>

            {/* Member Since */}
            <Text style={styles.memberSince}>
                Member since {new Date(user.joinDate).toLocaleDateString()}
            </Text>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        paddingBottom: spacing['3xl'],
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
    header: {
        alignItems: 'center',
        padding: spacing.xl,
        paddingTop: spacing['2xl'],
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: colors.primaryLight,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    avatarEmoji: {
        fontSize: 48,
    },
    name: {
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
        textAlign: 'center',
    },
    editHint: {
        fontSize: typography.fontSize.xs,
        color: colors.textLight,
        textAlign: 'center',
        marginTop: 2,
    },
    nameEdit: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    nameInput: {
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
        borderBottomWidth: 2,
        borderBottomColor: colors.primary,
        paddingVertical: 4,
        textAlign: 'center',
        minWidth: 200,
    },
    description: {
        fontSize: typography.fontSize.base,
        color: colors.textSecondary,
        textAlign: 'center',
        marginTop: spacing.sm,
    },
    descriptionEdit: {
        width: '100%',
        marginTop: spacing.sm,
    },
    descriptionInput: {
        fontSize: typography.fontSize.base,
        color: colors.textPrimary,
        borderWidth: 1,
        borderColor: colors.primary,
        borderRadius: 8,
        padding: spacing.sm,
        textAlign: 'center',
        minHeight: 60,
    },
    saveButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.md,
        paddingVertical: spacing.sm,
        borderRadius: 8,
        marginTop: spacing.sm,
    },
    saveButtonText: {
        color: colors.white,
        fontWeight: typography.fontWeight.semibold,
        textAlign: 'center',
    },
    progressCard: {
        backgroundColor: colors.cardBackground,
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
    levelTitle: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.primary,
        marginBottom: spacing.md,
    },
    statsCard: {
        backgroundColor: colors.cardBackground,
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
    cardTitle: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
        marginBottom: spacing.md,
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: spacing.md,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: typography.fontSize['2xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.primary,
    },
    statLabel: {
        fontSize: typography.fontSize.xs,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
    achievementsCard: {
        backgroundColor: colors.cardBackground,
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
    achievementsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.sm,
    },
    achievementBadge: {
        width: '30%',
        aspectRatio: 1,
        backgroundColor: colors.backgroundLight,
        borderRadius: 12,
        padding: spacing.sm,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    achievementLocked: {
        opacity: 0.3,
    },
    achievementIcon: {
        fontSize: 32,
        marginBottom: spacing.xs,
    },
    achievementTitle: {
        fontSize: typography.fontSize.xs,
        fontWeight: typography.fontWeight.semibold,
        color: colors.textPrimary,
        textAlign: 'center',
    },
    achievementCheck: {
        position: 'absolute',
        top: 4,
        right: 4,
        fontSize: 16,
        color: colors.success,
    },
    settingsCard: {
        backgroundColor: colors.cardBackground,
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
    settingItem: {
        paddingVertical: spacing.md,
    },
    settingText: {
        fontSize: typography.fontSize.base,
        color: colors.danger,
        fontWeight: typography.fontWeight.medium,
    },
    memberSince: {
        fontSize: typography.fontSize.sm,
        color: colors.textLight,
        textAlign: 'center',
        marginBottom: spacing.lg,
    },
});
