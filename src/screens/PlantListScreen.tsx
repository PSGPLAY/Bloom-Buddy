import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { colors, typography, spacing } from '../theme';
import { Plant } from '../models/Plant';
import { getPlants } from '../services/StorageService';
import { PlantCard } from '../components/PlantCard';

interface PlantListScreenProps {
    navigation: any;
}

export const PlantListScreen: React.FC<PlantListScreenProps> = ({ navigation }) => {
    const [plants, setPlants] = useState<Plant[]>([]);

    useFocusEffect(
        React.useCallback(() => {
            loadPlants();
        }, [])
    );

    const loadPlants = async () => {
        const plantsData = await getPlants();
        setPlants(plantsData);
    };

    const renderPlant = ({ item }: { item: Plant }) => (
        <PlantCard
            plant={item}
            onPress={() => navigation.navigate('PlantDetail', { plantId: item.id })}
        />
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>My Plants</Text>
                <Text style={styles.count}>{plants.length} plant{plants.length !== 1 ? 's' : ''}</Text>
            </View>

            {plants.length === 0 ? (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyEmoji}>🌱</Text>
                    <Text style={styles.emptyTitle}>No plants yet!</Text>
                    <Text style={styles.emptySubtitle}>
                        Add your first plant to start your collection
                    </Text>
                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={() => navigation.navigate('Camera')}
                    >
                        <Text style={styles.addButtonText}>📸 Add Plant</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={plants}
                    renderItem={renderPlant}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                />
            )}

            {plants.length > 0 && (
                <TouchableOpacity
                    style={styles.fab}
                    onPress={() => navigation.navigate('Camera')}
                >
                    <Text style={styles.fabIcon}>+</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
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
    count: {
        fontSize: typography.fontSize.base,
        color: colors.textSecondary,
        marginTop: spacing.xs,
    },
    listContent: {
        paddingBottom: spacing['3xl'],
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.xl,
    },
    emptyEmoji: {
        fontSize: 64,
        marginBottom: spacing.md,
    },
    emptyTitle: {
        fontSize: typography.fontSize.xl,
        fontWeight: typography.fontWeight.bold,
        color: colors.textPrimary,
        marginBottom: spacing.sm,
    },
    emptySubtitle: {
        fontSize: typography.fontSize.base,
        color: colors.textSecondary,
        textAlign: 'center',
        marginBottom: spacing.lg,
    },
    addButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.md,
        borderRadius: 25,
    },
    addButtonText: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
    },
    fab: {
        position: 'absolute',
        bottom: spacing.xl,
        right: spacing.xl,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 8,
    },
    fabIcon: {
        fontSize: 32,
        color: colors.white,
        fontWeight: typography.fontWeight.bold,
    },
});
