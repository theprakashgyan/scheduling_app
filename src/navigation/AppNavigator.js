import React, { useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // Built into Expo

import { AuthContext } from '../context/AuthContext';
import { COLORS } from '../constants/theme';

// We will build these screens next
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import AppointmentsScreen from '../screens/AppointmentsScreen';
import ProviderDetailsScreen from '../screens/ProviderDetailsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tabs for Authenticated Users
const MainTabs = () => (
    <Tab.Navigator
        screenOptions={({ route }) => ({
            tabBarIcon: ({ color, size }) => {
                let iconName = route.name === 'Home' ? 'home-outline' : 'calendar-outline';
                return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: COLORS.primary,
            tabBarInactiveTintColor: COLORS.textLight,
            headerShown: true,
            headerStyle: { backgroundColor: COLORS.card },
            headerTintColor: COLORS.text,
        })}
    >
        <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Find a Provider' }} />
        <Tab.Screen name="Appointments" component={AppointmentsScreen} options={{ title: 'My Bookings' }} />
    </Tab.Navigator>


);

export default function AppNavigator() {
    const { user, isLoading } = useContext(AuthContext);

    // Return null or a loading spinner while checking AsyncStorage
    if (isLoading) return null;

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {user ? (
                    // Authenticated Stack: Wrap multiple screens in a Fragment <>
                    <>
                        <Stack.Screen name="Main" component={MainTabs} />
                        <Stack.Screen
                            name="ProviderDetails"
                            component={ProviderDetailsScreen}
                            options={{
                                headerShown: true,
                                title: 'Provider Details',
                                headerTintColor: COLORS.primary
                            }}
                        />
                    </>
                ) : (
                    // Auth Stack
                    <Stack.Screen name="Login" component={LoginScreen} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}