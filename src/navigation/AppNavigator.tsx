import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Text } from 'react-native';
import { colors } from '../theme';

import { HomeScreen } from '../screens/HomeScreen';
import { PlantListScreen } from '../screens/PlantListScreen';
import { PlantDetailScreen } from '../screens/PlantDetailScreen';
import { CameraScreen } from '../screens/CameraScreen';
import { MotivationScreen } from '../screens/MotivationScreen';
import { ProfileScreen } from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const PlantStack = () => {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="PlantList"
                component={PlantListScreen}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="PlantDetail"
                component={PlantDetailScreen}
                options={{
                    title: 'Plant Details',
                    headerStyle: { backgroundColor: colors.primary },
                    headerTintColor: colors.white,
                }}
            />
        </Stack.Navigator>
    );
};

const MainTabs = () => {
    return (
        <Tab.Navigator
            screenOptions={{
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.gray500,
                tabBarStyle: {
                    backgroundColor: colors.white,
                    borderTopWidth: 1,
                    borderTopColor: colors.gray200,
                    paddingBottom: 8,
                    paddingTop: 8,
                    height: 60,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                },
                headerShown: false,
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarIcon: ({ color }) => <TabIcon emoji="🏠" color={color} />,
                }}
            />
            <Tab.Screen
                name="Plants"
                component={PlantStack}
                options={{
                    tabBarIcon: ({ color }) => <TabIcon emoji="🌿" color={color} />,
                }}
            />
            <Tab.Screen
                name="Camera"
                component={CameraScreen}
                options={{
                    tabBarIcon: ({ color }) => <TabIcon emoji="📸" color={color} />,
                    headerShown: true,
                    title: 'Add Plant',
                    headerStyle: { backgroundColor: colors.primary },
                    headerTintColor: colors.white,
                }}
            />
            <Tab.Screen
                name="Motivation"
                component={MotivationScreen}
                options={{
                    tabBarIcon: ({ color }) => <TabIcon emoji="💡" color={color} />,
                }}
            />
            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ color }) => <TabIcon emoji="👤" color={color} />,
                }}
            />
        </Tab.Navigator>
    );
};

const TabIcon = ({ emoji, color }: { emoji: string; color: string }) => {
    return <Text style={{ fontSize: 24, opacity: color === colors.primary ? 1 : 0.5 }}>{emoji}</Text>;
};

export const AppNavigator = () => {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen
                name="PlantDetail"
                component={PlantDetailScreen}
                options={{
                    headerShown: true,
                    title: 'Plant Details',
                    headerStyle: { backgroundColor: colors.primary },
                    headerTintColor: colors.white,
                }}
            />
        </Stack.Navigator>
    );
};
