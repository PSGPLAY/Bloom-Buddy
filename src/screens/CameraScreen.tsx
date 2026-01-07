import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    Alert,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { colors, typography, spacing } from '../theme';
import { Plant, ADD_PLANT_XP } from '../models/Plant';
import { addPlant } from '../services/StorageService';
import { identifyPlant } from '../services/PlantIdentificationService';
import { awardXP } from '../services/GamificationService';

interface CameraScreenProps {
    navigation: any;
}

export const CameraScreen: React.FC<CameraScreenProps> = ({ navigation }) => {
    const [permission, requestPermission] = useCameraPermissions();
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [isIdentifying, setIsIdentifying] = useState(false);
    const cameraRef = useRef<any>(null);

    if (!permission) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View style={styles.permissionContainer}>
                <Text style={styles.permissionText}>
                    Camera permission is required to identify plants
                </Text>
                <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
                    <Text style={styles.permissionButtonText}>Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const takePicture = async () => {
        if (cameraRef.current) {
            const photo = await cameraRef.current.takePictureAsync({
                quality: 0.8,
                base64: true,
            });
            setCapturedImage(photo.uri);
        }
    };

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
            base64: true,
        });

        if (!result.canceled) {
            setCapturedImage(result.assets[0].uri);
        }
    };

    const handleIdentify = async () => {
        if (!capturedImage) return;

        setIsIdentifying(true);

        try {
            // For now, we'll use the mock data since we don't have base64
            const result = await identifyPlant('');

            const newPlant: Plant = {
                id: Date.now().toString(),
                name: result.name,
                nickname: result.name,
                species: result.species,
                photoUri: capturedImage,
                waterRequirement: result.waterRequirement,
                sunlightRequirement: result.sunlightRequirement,
                fertilizerRequirement: result.fertilizerRequirement,
                waterLevel: 80,
                sunlightLevel: 80,
                fertilizerLevel: 80,
                xpEarned: 0,
                addedDate: new Date().toISOString(),
                aiConfidence: result.confidence,
                careInstructions: `${result.careInstructions.watering}\n\n${result.careInstructions.sunlight}\n\n${result.careInstructions.fertilizer}`,
            };

            await addPlant(newPlant);
            await awardXP('addPlant');

            Alert.alert(
                'Plant Added! 🌱',
                `${result.name} has been added to your collection. You earned ${ADD_PLANT_XP} XP!`,
                [
                    {
                        text: 'View Plant',
                        onPress: () => {
                            navigation.navigate('PlantDetail', { plantId: newPlant.id });
                        },
                    },
                    {
                        text: 'Add Another',
                        onPress: () => {
                            setCapturedImage(null);
                        },
                    },
                ]
            );
        } catch (error) {
            Alert.alert('Error', 'Failed to identify plant. Please try again.');
        } finally {
            setIsIdentifying(false);
        }
    };

    const retake = () => {
        setCapturedImage(null);
    };

    if (capturedImage) {
        return (
            <View style={styles.container}>
                <Image source={{ uri: capturedImage }} style={styles.preview} />

                {isIdentifying ? (
                    <View style={styles.loadingOverlay}>
                        <ActivityIndicator size="large" color={colors.white} />
                        <Text style={styles.loadingText}>Identifying plant...</Text>
                    </View>
                ) : (
                    <View style={styles.previewActions}>
                        <TouchableOpacity style={styles.retakeButton} onPress={retake}>
                            <Text style={styles.retakeButtonText}>Retake</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.identifyButton} onPress={handleIdentify}>
                            <Text style={styles.identifyButtonText}>Identify Plant</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <CameraView style={styles.camera} ref={cameraRef} facing="back">
                <View style={styles.overlay}>
                    <View style={styles.frame} />
                </View>

                <View style={styles.controls}>
                    <TouchableOpacity style={styles.galleryButton} onPress={pickImage}>
                        <Text style={styles.galleryIcon}>🖼️</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
                        <View style={styles.captureButtonInner} />
                    </TouchableOpacity>

                    <View style={styles.placeholder} />
                </View>
            </CameraView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.black,
    },
    permissionContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.xl,
        backgroundColor: colors.background,
    },
    permissionText: {
        fontSize: typography.fontSize.lg,
        color: colors.textPrimary,
        textAlign: 'center',
        marginBottom: spacing.xl,
    },
    permissionButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.md,
        borderRadius: 25,
    },
    permissionButtonText: {
        fontSize: typography.fontSize.base,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
    },
    camera: {
        flex: 1,
    },
    overlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    frame: {
        width: 280,
        height: 280,
        borderWidth: 3,
        borderColor: colors.white,
        borderRadius: 20,
        backgroundColor: 'transparent',
    },
    controls: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: spacing.xl,
        paddingBottom: spacing['2xl'],
    },
    galleryButton: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    galleryIcon: {
        fontSize: 28,
    },
    captureButton: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    captureButtonInner: {
        width: 68,
        height: 68,
        borderRadius: 34,
        backgroundColor: colors.primary,
    },
    placeholder: {
        width: 60,
    },
    preview: {
        flex: 1,
        resizeMode: 'cover',
    },
    loadingOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.semibold,
        color: colors.white,
        marginTop: spacing.md,
    },
    previewActions: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        padding: spacing.xl,
        gap: spacing.md,
    },
    retakeButton: {
        flex: 1,
        backgroundColor: colors.gray700,
        padding: spacing.md,
        borderRadius: 25,
        alignItems: 'center',
    },
    retakeButtonText: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
    },
    identifyButton: {
        flex: 1,
        backgroundColor: colors.primary,
        padding: spacing.md,
        borderRadius: 25,
        alignItems: 'center',
    },
    identifyButtonText: {
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
        color: colors.white,
    },
});
