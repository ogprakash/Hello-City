import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, typography, shadows } from '../theme';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, onPress }) => {
    const { addToCart, isInCart } = useCart();
    const discount = product.originalPrice
        ? Math.round(
            ((product.originalPrice - product.price) / product.originalPrice) * 100,
        )
        : 0;

    const renderStars = rating => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalf = rating % 1 >= 0.5;
        for (let i = 0; i < 5; i++) {
            if (i < fullStars) {
                stars.push('★');
            } else if (i === fullStars && hasHalf) {
                stars.push('★');
            } else {
                stars.push('☆');
            }
        }
        return stars.join('');
    };

    const inCart = isInCart(product.id);

    return (
        <TouchableOpacity
            activeOpacity={0.85}
            onPress={onPress}
            style={styles.container}>
            <View style={styles.imageContainer}>
                <Text style={styles.image}>{product.image}</Text>
                {product.badge && (
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{product.badge}</Text>
                    </View>
                )}
                {discount > 0 && (
                    <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>-{discount}%</Text>
                    </View>
                )}
            </View>
            <View style={styles.infoContainer}>
                <Text style={styles.name} numberOfLines={2}>
                    {product.name}
                </Text>
                <View style={styles.ratingRow}>
                    <Text style={styles.stars}>{renderStars(product.rating)}</Text>
                    <Text style={styles.reviews}>({product.reviews})</Text>
                </View>
                <View style={styles.priceRow}>
                    <Text style={styles.price}>${product.price.toFixed(2)}</Text>
                    {product.originalPrice && (
                        <Text style={styles.originalPrice}>
                            ${product.originalPrice.toFixed(2)}
                        </Text>
                    )}
                </View>
                <TouchableOpacity
                    onPress={e => {
                        e.stopPropagation();
                        if (!inCart) {
                            addToCart(product);
                        }
                    }}
                    activeOpacity={0.7}
                    style={[styles.addButton, inCart && styles.addButtonInCart]}>
                    <Text style={[styles.addButtonText, inCart && styles.addButtonTextInCart]}>
                        {inCart ? '✓ Added' : '+ Add'}
                    </Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.surface,
        borderRadius: 20,
        margin: 6,
        overflow: 'hidden',
        ...shadows.medium,
    },
    imageContainer: {
        height: 140,
        backgroundColor: colors.primarySurface,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
    },
    image: {
        fontSize: 56,
    },
    badge: {
        position: 'absolute',
        top: 10,
        left: 10,
        backgroundColor: colors.primary,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        ...typography.captionBold,
        color: colors.textOnPrimary,
        fontSize: 10,
    },
    discountBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: colors.error,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    discountText: {
        ...typography.captionBold,
        color: colors.textOnPrimary,
        fontSize: 10,
    },
    infoContainer: {
        padding: 12,
    },
    name: {
        ...typography.bodyBold,
        color: colors.text,
        marginBottom: 4,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6,
    },
    stars: {
        fontSize: 12,
        color: colors.star,
        marginRight: 4,
    },
    reviews: {
        ...typography.caption,
        color: colors.textMuted,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 10,
    },
    price: {
        ...typography.priceSmall,
        color: colors.primary,
    },
    originalPrice: {
        ...typography.caption,
        color: colors.textMuted,
        textDecorationLine: 'line-through',
    },
    addButton: {
        backgroundColor: colors.primary,
        paddingVertical: 8,
        borderRadius: 10,
        alignItems: 'center',
    },
    addButtonInCart: {
        backgroundColor: colors.successLight,
    },
    addButtonText: {
        ...typography.captionBold,
        color: colors.textOnPrimary,
    },
    addButtonTextInCart: {
        color: colors.success,
    },
});

export default ProductCard;
