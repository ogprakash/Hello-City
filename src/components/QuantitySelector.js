import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography } from '../theme';

const QuantitySelector = ({ quantity, onIncrease, onDecrease, min = 1, max = 99 }) => {
    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={onDecrease}
                disabled={quantity <= min}
                activeOpacity={0.7}
                style={[styles.button, quantity <= min && styles.buttonDisabled]}>
                <Text style={[styles.buttonText, quantity <= min && styles.buttonTextDisabled]}>
                    −
                </Text>
            </TouchableOpacity>
            <View style={styles.quantityContainer}>
                <Text style={styles.quantity}>{quantity}</Text>
            </View>
            <TouchableOpacity
                onPress={onIncrease}
                disabled={quantity >= max}
                activeOpacity={0.7}
                style={[styles.button, styles.buttonIncrease, quantity >= max && styles.buttonDisabled]}>
                <Text style={[styles.buttonText, styles.buttonIncreaseText, quantity >= max && styles.buttonTextDisabled]}>
                    +
                </Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1.5,
        borderColor: colors.border,
    },
    button: {
        width: 36,
        height: 36,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
    },
    buttonIncrease: {
        backgroundColor: colors.primary,
    },
    buttonDisabled: {
        opacity: 0.4,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: '700',
        color: colors.text,
    },
    buttonIncreaseText: {
        color: colors.textOnPrimary,
    },
    buttonTextDisabled: {
        color: colors.textMuted,
    },
    quantityContainer: {
        width: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantity: {
        ...typography.bodyBold,
        color: colors.text,
    },
});

export default QuantitySelector;
