import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, StatusBar } from 'react-native';
import { colors, typography, shadows } from '../theme';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const ProfileScreen = ({ navigation }) => {
    const { user, isGuest, isLoggedIn, logout } = useAuth();

    const menuItems = isLoggedIn
        ? [
            { icon: '📦', label: 'My Orders', subtitle: 'View order history' },
            { icon: '📍', label: 'Addresses', subtitle: 'Manage shipping addresses' },
            { icon: '💳', label: 'Payment Methods', subtitle: 'Cards & wallets' },
            { icon: '🔔', label: 'Notifications', subtitle: 'Preferences & alerts' },
            { icon: '❤️', label: 'Wishlist', subtitle: 'Saved items' },
            { icon: '⚙️', label: 'Settings', subtitle: 'App preferences' },
            { icon: '🆘', label: 'Help & Support', subtitle: 'FAQ & contact us' },
        ]
        : [
            { icon: '⚙️', label: 'Settings', subtitle: 'App preferences' },
            { icon: '🆘', label: 'Help & Support', subtitle: 'FAQ & contact us' },
        ];

    // Guest prompt
    if (isGuest) {
        return (
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

                {/* Guest Header */}
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <Text style={styles.avatar}>👤</Text>
                    </View>
                    <Text style={styles.userName}>Guest User</Text>
                    <Text style={styles.userEmail}>Sign in to unlock all features</Text>
                </View>

                {/* Login Prompt */}
                <View style={styles.loginPromptCard}>
                    <Text style={styles.loginPromptEmoji}>🔓</Text>
                    <Text style={styles.loginPromptTitle}>Unlock Full Access</Text>
                    <Text style={styles.loginPromptSubtitle}>
                        Log in to access order history, saved addresses, and personalized recommendations.
                    </Text>
                    <Button
                        title="Login / Sign Up"
                        icon="📩"
                        onPress={() => logout()}
                        style={styles.loginButton}
                    />
                </View>

                {/* Limited Menu */}
                <View style={styles.menuSection}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity
                            key={index}
                            activeOpacity={0.7}
                            style={styles.menuItem}>
                            <Text style={styles.menuIcon}>{item.icon}</Text>
                            <View style={styles.menuTextContainer}>
                                <Text style={styles.menuLabel}>{item.label}</Text>
                                <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                            </View>
                            <Text style={styles.menuArrow}>›</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.version}>HelloCity v1.0.0</Text>
            </ScrollView>
        );
    }

    // Logged-in profile
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />

            {/* Profile Header */}
            <View style={styles.profileHeader}>
                <View style={styles.avatarContainer}>
                    <Text style={styles.avatar}>👤</Text>
                </View>
                <Text style={styles.userName}>{user?.name || 'HelloCity User'}</Text>
                <Text style={styles.userEmail}>
                    {user?.phone ? `+91 ${user.phone}` : 'shopper@hellocity.com'}
                </Text>
                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{user?.orders?.length || 0}</Text>
                        <Text style={styles.statLabel}>Orders</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>0</Text>
                        <Text style={styles.statLabel}>Wishlist</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>0</Text>
                        <Text style={styles.statLabel}>Coupons</Text>
                    </View>
                </View>
            </View>

            {/* Menu Items */}
            <View style={styles.menuSection}>
                {menuItems.map((item, index) => (
                    <TouchableOpacity
                        key={index}
                        activeOpacity={0.7}
                        style={styles.menuItem}>
                        <Text style={styles.menuIcon}>{item.icon}</Text>
                        <View style={styles.menuTextContainer}>
                            <Text style={styles.menuLabel}>{item.label}</Text>
                            <Text style={styles.menuSubtitle}>{item.subtitle}</Text>
                        </View>
                        <Text style={styles.menuArrow}>›</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Logout */}
            <TouchableOpacity
                activeOpacity={0.7}
                style={styles.logoutButton}
                onPress={logout}>
                <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>

            <Text style={styles.version}>HelloCity v1.0.0</Text>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    profileHeader: {
        alignItems: 'center',
        paddingTop: 40,
        paddingBottom: 24,
        backgroundColor: colors.primary,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        marginBottom: 20,
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    avatar: {
        fontSize: 40,
    },
    userName: {
        ...typography.h2,
        color: colors.textOnPrimary,
        marginBottom: 4,
    },
    userEmail: {
        ...typography.body,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 16,
        paddingVertical: 14,
        paddingHorizontal: 32,
        gap: 20,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        ...typography.h3,
        color: colors.textOnPrimary,
    },
    statLabel: {
        ...typography.caption,
        color: 'rgba(255,255,255,0.7)',
    },
    statDivider: {
        width: 1,
        height: 30,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    // Login Prompt
    loginPromptCard: {
        backgroundColor: colors.surface,
        marginHorizontal: 20,
        borderRadius: 20,
        padding: 24,
        alignItems: 'center',
        marginBottom: 20,
        ...shadows.medium,
    },
    loginPromptEmoji: {
        fontSize: 40,
        marginBottom: 12,
    },
    loginPromptTitle: {
        ...typography.h3,
        color: colors.text,
        marginBottom: 8,
    },
    loginPromptSubtitle: {
        ...typography.body,
        color: colors.textMuted,
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 22,
    },
    loginButton: {
        width: '100%',
    },
    menuSection: {
        marginHorizontal: 20,
        backgroundColor: colors.surface,
        borderRadius: 20,
        overflow: 'hidden',
        ...shadows.small,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: colors.borderLight,
    },
    menuIcon: {
        fontSize: 24,
        marginRight: 16,
    },
    menuTextContainer: {
        flex: 1,
    },
    menuLabel: {
        ...typography.bodyBold,
        color: colors.text,
    },
    menuSubtitle: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: 2,
    },
    menuArrow: {
        fontSize: 24,
        color: colors.textMuted,
        fontWeight: '300',
    },
    logoutButton: {
        marginHorizontal: 20,
        marginTop: 20,
        paddingVertical: 16,
        borderRadius: 14,
        backgroundColor: colors.errorLight,
        alignItems: 'center',
    },
    logoutText: {
        ...typography.button,
        color: colors.error,
    },
    version: {
        ...typography.caption,
        color: colors.textMuted,
        textAlign: 'center',
        marginTop: 20,
        marginBottom: 40,
    },
});

export default ProfileScreen;
