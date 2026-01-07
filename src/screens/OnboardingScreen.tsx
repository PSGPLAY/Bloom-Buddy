import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing } from '../theme';
import { User, ACHIEVEMENTS } from '../models/User';
import { saveUser, setOnboardingComplete } from '../services/StorageService';

interface OnboardingScreenProps {
    onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [step, setStep] = useState(1);

    const handleContinue = () => {
        if (step === 1 && name.trim()) {
            setStep(2);
        } else if (step === 2) {
            handleComplete();
        }
    };

    const handleComplete = async () => {
        const newUser: User = {
            id: Date.now().toString(),
            name: name.trim(),
            description: description.trim() || 'Plant enthusiast 🌱',
            totalXP: 0,
            level: 1,
            currentStreak: 0,
            longestStreak: 0,
            achievements: [],
            joinDate: new Date().toISOString(),
            lastActiveDate: new Date().toISOString(),
        };

        await saveUser(newUser);
        await setOnboardingComplete();
        onComplete();
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <LinearGradient
                colors={[colors.primary, colors.primaryLight, colors.background]}
                style={styles.gradient}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    {step === 1 ? (
                        <View style={styles.content}>
                            <Text style={styles.emoji}>🌱</Text>
                            <Text style={styles.title}>Welcome to BloomBuddy!</Text>
                            <Text style={styles.subtitle}>
                                Your personal plant care companion
                            </Text>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>What's your name?</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="Enter your name"
                                    placeholderTextColor={colors.gray400}
                                    value={name}
                                    onChangeText={setName}
                                    autoFocus
                                />
                            </View>

                            <TouchableOpacity
                                style={[
                                    styles.button,
                                    !name.trim() && styles.buttonDisabled,
                                ]}
                                onPress={handleContinue}
                                disabled={!name.trim()}
                            >
                                <Text style={styles.buttonText}>Continue</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={styles.content}>
                            <Text style={styles.emoji}>🎮</Text>
                            <Text style={styles.title}>Let's Make It Fun!</Text>
                            <Text style={styles.subtitle}>
                                Earn XP by caring for your plants, level up, and unlock achievements!
                            </Text>

                            <View style={styles.inputContainer}>
                                <Text style={styles.label}>Tell us about yourself (optional)</Text>
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    placeholder="e.g., I love succulents and tropical plants"
                                    placeholderTextColor={colors.gray400}
                                    value={description}
                                    onChangeText={setDescription}
                                    multiline
                                    numberOfLines={3}
                                />
                            </View>

                            <View style={styles.featureList}>
                                <View style={styles.featureItem}>
                                    <Text style={styles.featureIcon}>📸</Text>
                                    <Text style={styles.featureText}>
                                        Identify plants with AI
                                    </Text>
                                </View>
                                <View style={styles.featureItem}>
                                    <Text style={styles.featureIcon}>💧</Text>
                                    <Text style={styles.featureText}>
                                        Track watering & care
                                    </Text>
                                </View>
                                <View style={styles.featureItem}>
                                    <Text style={styles.featureIcon}>🏆</Text>
                                    <Text style={styles.featureText}>
                                        Earn XP & achievements
                                    </Text>
                                </View>
                                <View style={styles.featureItem}>
                                    <Text style={styles.featureIcon}>📈</Text>
                                    <Text style={styles.featureText}>
                                        Build your streak
                                    </Text>
                                </View>
                            </View>

                            <TouchableOpacity
                                style={styles.button}
                                onPress={handleContinue}
                            >
                                <Text style={styles.buttonText}>Start Growing!</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </ScrollView>
            </LinearGradient>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradient: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        justifyContent: 'center',
        padding: spacing.xl,
    },
    content: {
        alignItems: 'center',
    },
    emoji: {
        fontSize: 80,
        marginBottom: spacing.lg,
    },
    title: {
        fontSize: typography.fontSize['3xl'],
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
        textAlign: 'center',
        marginBottom: spacing.sm,
    },
    subtitle: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.regular,
        color: colors.white,
        textAlign: 'center',
        marginBottom: spacing.xl,
        opacity: 0.9,
    },
    inputContainer: {
        width: '100%',
        marginBottom: spacing.xl,
    },
    label: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.semibold,
        color: colors.white,
        marginBottom: spacing.sm,
    },
    input: {
        backgroundColor: colors.white,
        borderRadius: 12,
        padding: spacing.md,
        fontSize: typography.fontSize.base,
        color: colors.textPrimary,
    },
    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },
    button: {
        backgroundColor: colors.white,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.md,
        borderRadius: 25,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.primary,
    },
    featureList: {
        width: '100%',
        marginBottom: spacing.xl,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        padding: spacing.md,
        borderRadius: 12,
        marginBottom: spacing.sm,
    },
    featureIcon: {
        fontSize: 24,
        marginRight: spacing.md,
    },
    featureText: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.medium,
        color: colors.white,
    },
});
