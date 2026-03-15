import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { colors, typography, shadows } from '../theme';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

import HomeScreen from '../screens/HomeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LoginScreen from '../screens/LoginScreen';
import OTPScreen from '../screens/OTPScreen';
import CustomizeBrandScreen from '../screens/CustomizeBrandScreen';
import CustomizeModelScreen from '../screens/CustomizeModelScreen';
import CustomizeSkinScreen from '../screens/CustomizeSkinScreen';
import SkinPreviewScreen from '../screens/SkinPreviewScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const AuthStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen
            name="OTP"
            component={OTPScreen}
            options={{ animation: 'slide_from_right' }}
        />
    </Stack.Navigator>
);

const ShopStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen
            name="ProductDetail"
            component={ProductDetailScreen}
            options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
            name="CustomizeBrand"
            component={CustomizeBrandScreen}
            options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
            name="CustomizeModel"
            component={CustomizeModelScreen}
            options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
            name="CustomizeSkin"
            component={CustomizeSkinScreen}
            options={{ animation: 'slide_from_right' }}
        />
        <Stack.Screen
            name="SkinPreview"
            component={SkinPreviewScreen}
            options={{ animation: 'slide_from_right' }}
        />
    </Stack.Navigator>
);

const CartStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Cart" component={CartScreen} />
        <Stack.Screen
            name="Checkout"
            component={CheckoutScreen}
            options={{ animation: 'slide_from_right' }}
        />
    </Stack.Navigator>
);

const TabIcon = ({ icon, label, focused, badgeCount }) => (
    <View style={styles.tabIconContainer}>
        <View style={[styles.tabIconWrapper, focused && styles.tabIconWrapperActive]}>
            <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>
                {icon}
            </Text>
            {badgeCount > 0 && (
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                        {badgeCount > 9 ? '9+' : badgeCount}
                    </Text>
                </View>
            )}
        </View>
        <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
            {label}
        </Text>
    </View>
);

const MainTabs = () => {
    const { cartCount } = useCart();

    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarShowLabel: false,
            }}>
            <Tab.Screen
                name="ShopTab"
                component={ShopStack}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="🏠" label="Home" focused={focused} />
                    ),
                }}
            />
            <Tab.Screen
                name="CartTab"
                component={CartStack}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon
                            icon="🛒"
                            label="Cart"
                            focused={focused}
                            badgeCount={cartCount}
                        />
                    ),
                }}
            />
            <Tab.Screen
                name="ProfileTab"
                component={ProfileScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="👤" label="Profile" focused={focused} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    const { isAuthenticated } = useAuth();

    return (
        <NavigationContainer>
            {isAuthenticated ? <MainTabs /> : <AuthStack />}
        </NavigationContainer>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        height: 80,
        backgroundColor: colors.surface,
        borderTopWidth: 0,
        paddingBottom: 10,
        paddingTop: 10,
        ...shadows.large,
    },
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabIconWrapper: {
        width: 44,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    tabIconWrapperActive: {
        backgroundColor: colors.primarySurface,
    },
    tabIcon: {
        fontSize: 22,
        opacity: 0.5,
    },
    tabIconActive: {
        opacity: 1,
    },
    tabLabel: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: 4,
        fontSize: 11,
    },
    tabLabelActive: {
        color: colors.primary,
        fontWeight: '700',
    },
    badge: {
        position: 'absolute',
        top: -4,
        right: -8,
        backgroundColor: colors.error,
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
    },
    badgeText: {
        color: colors.textOnPrimary,
        fontSize: 10,
        fontWeight: '800',
    },
});

export default AppNavigator;
