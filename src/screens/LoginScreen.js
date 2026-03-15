import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import { colors, typography, shadows } from '../theme';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const LoginScreen = ({ navigation }) => {
    const [phone, setPhone] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { sendOtp, continueAsGuest } = useAuth();

    const handleSendOtp = async () => {
        if (!phone.trim() || phone.trim().length < 10) {
            setError('Please enter a valid 10-digit mobile number');
            return;
        }
        setError('');
        setLoading(true);
        try {
            await sendOtp(phone.trim());
            navigation.navigate('OTP', { phone: phone.trim() });
        } catch (e) {
            setError('Failed to send OTP. Please try again.');
        }
        setLoading(false);
    };

    const handleGuest = () => {
        continueAsGuest();
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.flex}>
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled">
                    {/* Logo Section */}
                    <View style={styles.logoSection}>
                        <View style={styles.logoContainer}>
                            <Text style={styles.logoEmoji}>🏙️</Text>
                        </View>
                        <Text style={styles.appName}>HelloCity</Text>
                        <Text style={styles.tagline}>Your city, your style</Text>
                    </View>

                    {/* Login Form */}
                    <View style={styles.formSection}>
                        <Text style={styles.formTitle}>Welcome Back!</Text>
                        <Text style={styles.formSubtitle}>
                            Enter your mobile number to continue
                        </Text>

                        <View style={styles.phoneInputContainer}>
                            <View style={styles.countryCode}>
                                <Text style={styles.flag}>🇮🇳</Text>
                                <Text style={styles.countryCodeText}>+91</Text>
                            </View>
                            <TextInput
                                style={styles.phoneInput}
                                placeholder="Enter mobile number"
                                placeholderTextColor={colors.textMuted}
                                keyboardType="phone-pad"
                                maxLength={10}
                                value={phone}
                                onChangeText={text => {
                                    setPhone(text.replace(/[^0-9]/g, ''));
                                    setError('');
                                }}
                            />
                        </View>

                        {error ? (
                            <Text style={styles.errorText}>{error}</Text>
                        ) : null}

                        <Button
                            title="Send OTP"
                            icon="📩"
                            onPress={handleSendOtp}
                            loading={loading}
                            disabled={loading}
                            style={styles.sendButton}
                        />

                        <View style={styles.dividerContainer}>
                            <View style={styles.dividerLine} />
                            <Text style={styles.dividerText}>or</Text>
                            <View style={styles.dividerLine} />
                        </View>

                        <Button
                            title="Continue as Guest"
                            variant="outline"
                            icon="👤"
                            onPress={handleGuest}
                            style={styles.guestButton}
                        />
                    </View>

                    {/* Footer */}
                    <Text style={styles.footerText}>
                        By continuing, you agree to our Terms & Privacy Policy
                    </Text>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    flex: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
    },
    logoSection: {
        alignItems: 'center',
        marginBottom: 40,
    },
    logoContainer: {
        width: 100,
        height: 100,
        borderRadius: 30,
        backgroundColor: colors.primarySurface,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        ...shadows.medium,
    },
    logoEmoji: {
        fontSize: 48,
    },
    appName: {
        ...typography.h1,
        color: colors.primary,
        marginBottom: 4,
    },
    tagline: {
        ...typography.body,
        color: colors.textMuted,
    },
    formSection: {
        backgroundColor: colors.surface,
        borderRadius: 24,
        padding: 24,
        ...shadows.medium,
    },
    formTitle: {
        ...typography.h2,
        color: colors.text,
        marginBottom: 8,
    },
    formSubtitle: {
        ...typography.body,
        color: colors.textSecondary,
        marginBottom: 24,
    },
    phoneInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: 14,
        overflow: 'hidden',
        marginBottom: 8,
    },
    countryCode: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 14,
        backgroundColor: colors.primarySurface,
        borderRightWidth: 1,
        borderRightColor: colors.border,
        gap: 6,
    },
    flag: {
        fontSize: 20,
    },
    countryCodeText: {
        ...typography.bodyBold,
        color: colors.text,
    },
    phoneInput: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 14,
        ...typography.body,
        color: colors.text,
        fontSize: 16,
        letterSpacing: 1,
    },
    errorText: {
        ...typography.caption,
        color: colors.error,
        marginBottom: 8,
        marginLeft: 4,
    },
    sendButton: {
        marginTop: 12,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: colors.border,
    },
    dividerText: {
        ...typography.caption,
        color: colors.textMuted,
        marginHorizontal: 16,
    },
    guestButton: {},
    footerText: {
        ...typography.caption,
        color: colors.textMuted,
        textAlign: 'center',
        marginTop: 24,
        marginBottom: 20,
    },
});

export default LoginScreen;
