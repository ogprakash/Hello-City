import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    KeyboardAvoidingView,
    Platform,
} from 'react-native';
import { colors, typography, shadows } from '../theme';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';

const OTP_LENGTH = 4;

const OTPScreen = ({ route, navigation }) => {
    const { phone } = route.params;
    const [otp, setOtp] = useState(['', '', '', '']);
    const [error, setError] = useState('');
    const [resendTimer, setResendTimer] = useState(30);
    const { verifyOtp } = useAuth();
    const inputRefs = useRef([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (resendTimer > 0) {
            const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
            return () => clearTimeout(timer);
        }
    }, [resendTimer]);

    useEffect(() => {
        // Auto-focus first input
        setTimeout(() => {
            inputRefs.current[0]?.focus();
        }, 300);
    }, []);

    const handleChange = (value, index) => {
        const newOtp = [...otp];
        newOtp[index] = value.replace(/[^0-9]/g, '');
        setOtp(newOtp);
        setError('');

        // Auto-next
        if (value && index < OTP_LENGTH - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e, index) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleVerify = async () => {
        const otpString = otp.join('');
        if (otpString.length !== OTP_LENGTH) {
            setError('Please enter the complete OTP');
            return;
        }
        setLoading(true);
        const result = await verifyOtp(phone, otpString);
        setLoading(false);
        if (!result.success) {
            setError(result.error || 'Verification failed');
        }
    };

    const handleResend = () => {
        setResendTimer(30);
        setOtp(['', '', '', '']);
        setError('');
        inputRefs.current[0]?.focus();
    };

    const maskedPhone = phone ? `${phone.slice(0, 3)}****${phone.slice(-3)}` : '';

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.flex}>
                {/* Back */}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>

                <View style={styles.content}>
                    <View style={styles.iconContainer}>
                        <Text style={styles.icon}>🔐</Text>
                    </View>
                    <Text style={styles.title}>Enter OTP</Text>
                    <Text style={styles.subtitle}>
                        We've sent a 4-digit code to{'\n'}
                        <Text style={styles.phoneText}>{maskedPhone}</Text>
                    </Text>

                    {/* OTP Boxes */}
                    <View style={styles.otpContainer}>
                        {otp.map((digit, index) => (
                            <TextInput
                                key={index}
                                ref={ref => (inputRefs.current[index] = ref)}
                                style={[
                                    styles.otpBox,
                                    digit ? styles.otpBoxFilled : null,
                                    error ? styles.otpBoxError : null,
                                ]}
                                value={digit}
                                onChangeText={value => handleChange(value, index)}
                                onKeyPress={e => handleKeyPress(e, index)}
                                keyboardType="number-pad"
                                maxLength={1}
                                textAlign="center"
                                selectionColor={colors.primary}
                            />
                        ))}
                    </View>

                    {error ? (
                        <Text style={styles.errorText}>{error}</Text>
                    ) : null}

                    <Button
                        title="Verify OTP"
                        icon="✓"
                        onPress={handleVerify}
                        loading={loading}
                        disabled={loading}
                        style={styles.verifyButton}
                    />

                    <View style={styles.resendContainer}>
                        {resendTimer > 0 ? (
                            <Text style={styles.resendTimer}>
                                Resend OTP in <Text style={styles.timerBold}>{resendTimer}s</Text>
                            </Text>
                        ) : (
                            <TouchableOpacity onPress={handleResend} activeOpacity={0.7}>
                                <Text style={styles.resendLink}>Resend OTP</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                </View>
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
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 20,
        ...shadows.small,
    },
    backIcon: {
        fontSize: 22,
        color: colors.text,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        paddingHorizontal: 32,
        paddingTop: 20,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: colors.primarySurface,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    icon: {
        fontSize: 36,
    },
    title: {
        ...typography.h2,
        color: colors.text,
        marginBottom: 8,
    },
    subtitle: {
        ...typography.body,
        color: colors.textSecondary,
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 22,
    },
    phoneText: {
        ...typography.bodyBold,
        color: colors.primary,
    },
    otpContainer: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 16,
    },
    otpBox: {
        width: 56,
        height: 56,
        borderRadius: 14,
        borderWidth: 2,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        fontSize: 24,
        fontWeight: '700',
        color: colors.text,
        ...shadows.small,
    },
    otpBoxFilled: {
        borderColor: colors.primary,
        backgroundColor: colors.primarySurface,
    },
    otpBoxError: {
        borderColor: colors.error,
    },
    errorText: {
        ...typography.caption,
        color: colors.error,
        marginBottom: 8,
    },
    verifyButton: {
        width: '100%',
        marginTop: 16,
    },
    resendContainer: {
        marginTop: 24,
    },
    resendTimer: {
        ...typography.body,
        color: colors.textMuted,
    },
    timerBold: {
        ...typography.bodyBold,
        color: colors.primary,
    },
    resendLink: {
        ...typography.bodyBold,
        color: colors.primary,
    },
});

export default OTPScreen;
