import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withSequence,
    withTiming,
    runOnJS,
} from 'react-native-reanimated';
import { colors, typography } from '../theme';

interface XPGainAnimationProps {
    amount: number;
    visible: boolean;
    onComplete?: () => void;
}

export const XPGainAnimation: React.FC<XPGainAnimationProps> = ({
    amount,
    visible,
    onComplete,
}) => {
    const translateY = useSharedValue(0);
    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.5);

    useEffect(() => {
        if (visible) {
            translateY.value = 0;
            opacity.value = 0;
            scale.value = 0.5;

            translateY.value = withTiming(-100, { duration: 2000 });
            opacity.value = withSequence(
                withTiming(1, { duration: 300 }),
                withTiming(1, { duration: 1400 }),
                withTiming(0, { duration: 300 }, (finished) => {
                    if (finished && onComplete) {
                        runOnJS(onComplete)();
                    }
                })
            );
            scale.value = withSpring(1, { damping: 10, stiffness: 100 });
        }
    }, [visible, amount]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [
                { translateY: translateY.value },
                { scale: scale.value },
            ],
            opacity: opacity.value,
        };
    });

    if (!visible) return null;

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            <Text style={styles.text}>+{amount} XP</Text>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        alignSelf: 'center',
        backgroundColor: colors.primary,
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    text: {
        color: colors.white,
        fontSize: typography.fontSize.lg,
        fontWeight: typography.fontWeight.bold,
    },
});
