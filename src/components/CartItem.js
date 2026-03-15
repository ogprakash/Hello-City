import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, shadows } from '../theme';
import QuantitySelector from './QuantitySelector';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
    const isCustomSkin = item.type === 'custom_skin';
    const displayImage = item.image || (isCustomSkin ? '🎨' : '📦');

    return (
        <View style={styles.container}>
            <View style={[styles.imageContainer, isCustomSkin && styles.customSkinImage]}>
                <Text style={styles.image}>{displayImage}</Text>
            </View>
            <View style={styles.infoContainer}>
                <Text style={styles.name} numberOfLines={2}>
                    {item.name}
                </Text>
                {isCustomSkin ? (
                    <Text style={styles.customSkinDetails} numberOfLines={1}>
                        {item.brand} • {item.model} • {item.design}
                    </Text>
                ) : null}
                <Text style={styles.price}>${item.price.toFixed(2)}</Text>
                <View style={styles.actions}>
                    <QuantitySelector
                        quantity={item.quantity}
                        onIncrease={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        onDecrease={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        min={0}
                    />
                    <TouchableOpacity onPress={() => onRemove(item.id)} activeOpacity={0.7}>
                        <Text style={styles.removeIcon}>🗑️</Text>
                    </TouchableOpacity>
                </View>
            </View>
            <View style={styles.totalContainer}>
                <Text style={styles.total}>
                    ${(item.price * item.quantity).toFixed(2)}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 12,
        marginHorizontal: 20,
        marginVertical: 6,
        ...shadows.small,
    },
    imageContainer: {
        width: 72,
        height: 72,
        backgroundColor: colors.primarySurface,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    customSkinImage: {
        backgroundColor: colors.accentLight,
    },
    image: {
        fontSize: 36,
    },
    infoContainer: {
        flex: 1,
        justifyContent: 'space-between',
    },
    name: {
        ...typography.bodyBold,
        color: colors.text,
    },
    customSkinDetails: {
        ...typography.caption,
        color: colors.primary,
        marginTop: 2,
    },
    price: {
        ...typography.caption,
        color: colors.textMuted,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    removeIcon: {
        fontSize: 18,
    },
    totalContainer: {
        justifyContent: 'flex-end',
        paddingLeft: 8,
    },
    total: {
        ...typography.priceSmall,
        color: colors.primary,
    },
});

export default CartItem;
