import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { colors, typography } from '../theme';

const Button = ({
    title,
    onPress,
    variant = 'primary',
    size = 'medium',
    disabled = false,
    loading = false,
    icon,
    style,
}) => {
    const getVariantStyles = () => {
        switch (variant) {
            case 'secondary':
                return {
                    container: styles.secondaryContainer,
                    text: styles.secondaryText,
                };
            case 'outline':
                return {
                    container: styles.outlineContainer,
                    text: styles.outlineText,
                };
            case 'ghost':
                return {
                    container: styles.ghostContainer,
                    text: styles.ghostText,
                };
            case 'danger':
                return {
                    container: styles.dangerContainer,
                    text: styles.dangerText,
                };
            default:
                return {
                    container: styles.primaryContainer,
                    text: styles.primaryText,
                };
        }
    };

    const getSizeStyles = () => {
        switch (size) {
            case 'small':
                return { container: styles.containerSmall, text: styles.textSmall };
            case 'large':
                return { container: styles.containerLarge, text: styles.textLarge };
            default:
                return {};
        }
    };

    const variantStyles = getVariantStyles();
    const sizeStyles = getSizeStyles();

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={disabled || loading}
            activeOpacity={0.7}
            style={[
                styles.container,
                variantStyles.container,
                sizeStyles.container,
                disabled && styles.disabled,
                style,
            ]}>
            {loading ? (
                <ActivityIndicator
                    color={variant === 'outline' ? colors.primary : colors.textOnPrimary}
                    size="small"
                />
            ) : (
                <>
                    {icon && <Text style={styles.icon}>{icon}</Text>}
                    <Text
                        style={[
                            styles.text,
                            variantStyles.text,
                            sizeStyles.text,
                        ]}>
                        {title}
                    </Text>
                </>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 14,
        gap: 8,
    },
    containerSmall: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
    },
    containerLarge: {
        paddingHorizontal: 32,
        paddingVertical: 18,
        borderRadius: 16,
    },
    text: {
        ...typography.button,
    },
    textSmall: {
        fontSize: 13,
    },
    textLarge: {
        fontSize: 18,
    },
    primaryContainer: {
        backgroundColor: colors.primary,
    },
    primaryText: {
        color: colors.textOnPrimary,
    },
    secondaryContainer: {
        backgroundColor: colors.primarySurface,
    },
    secondaryText: {
        color: colors.primary,
    },
    outlineContainer: {
        backgroundColor: 'transparent',
        borderWidth: 2,
        borderColor: colors.primary,
    },
    outlineText: {
        color: colors.primary,
    },
    ghostContainer: {
        backgroundColor: 'transparent',
    },
    ghostText: {
        color: colors.primary,
    },
    dangerContainer: {
        backgroundColor: colors.error,
    },
    dangerText: {
        color: colors.textOnPrimary,
    },
    disabled: {
        opacity: 0.5,
    },
    icon: {
        fontSize: 18,
    },
});

export default Button;
