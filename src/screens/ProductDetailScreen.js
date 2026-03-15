import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { colors, typography, shadows } from '../theme';
import { getProductById } from '../data/products';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import QuantitySelector from '../components/QuantitySelector';

const ProductDetailScreen = ({ route, navigation }) => {
    const { productId } = route.params;
    const product = getProductById(productId);
    const { addToCart, isInCart, items, updateQuantity } = useCart();
    const [selectedQuantity, setSelectedQuantity] = useState(1);

    if (!product) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Product not found</Text>
            </View>
        );
    }

    const inCart = isInCart(product.id);
    const cartItem = items.find(i => i.id === product.id);
    const discount = product.originalPrice
        ? Math.round(
            ((product.originalPrice - product.price) / product.originalPrice) * 100,
        )
        : 0;

    const renderStars = rating => {
        const stars = [];
        const fullStars = Math.floor(rating);
        for (let i = 0; i < 5; i++) {
            stars.push(i < fullStars ? '★' : '☆');
        }
        return stars.join('');
    };

    const handleAddToCart = () => {
        for (let i = 0; i < selectedQuantity; i++) {
            addToCart(product);
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Back button */}
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>

                {/* Hero Image */}
                <View style={styles.imageContainer}>
                    <Text style={styles.image}>{product.image}</Text>
                    {product.badge && (
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{product.badge}</Text>
                        </View>
                    )}
                </View>

                {/* Product Info */}
                <View style={styles.infoSection}>
                    <View style={styles.nameRow}>
                        <Text style={styles.name}>{product.name}</Text>
                    </View>

                    {/* Rating */}
                    <View style={styles.ratingRow}>
                        <Text style={styles.stars}>{renderStars(product.rating)}</Text>
                        <Text style={styles.rating}>{product.rating}</Text>
                        <Text style={styles.reviews}>({product.reviews} reviews)</Text>
                    </View>

                    {/* Price */}
                    <View style={styles.priceContainer}>
                        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
                        {product.originalPrice && (
                            <View style={styles.discountRow}>
                                <Text style={styles.originalPrice}>
                                    ${product.originalPrice.toFixed(2)}
                                </Text>
                                <View style={styles.discountBadge}>
                                    <Text style={styles.discountText}>{discount}% OFF</Text>
                                </View>
                            </View>
                        )}
                    </View>

                    {/* Divider */}
                    <View style={styles.divider} />

                    {/* Description */}
                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>{product.description}</Text>

                    {/* Features */}
                    {product.features && product.features.length > 0 && (
                        <>
                            <Text style={styles.sectionTitle}>Features</Text>
                            <View style={styles.featuresContainer}>
                                {product.features.map((feature, index) => (
                                    <View key={index} style={styles.featureChip}>
                                        <Text style={styles.featureCheck}>✓</Text>
                                        <Text style={styles.featureText}>{feature}</Text>
                                    </View>
                                ))}
                            </View>
                        </>
                    )}

                    {/* Quantity */}
                    {!inCart && (
                        <>
                            <Text style={styles.sectionTitle}>Quantity</Text>
                            <QuantitySelector
                                quantity={selectedQuantity}
                                onIncrease={() => setSelectedQuantity(q => q + 1)}
                                onDecrease={() => setSelectedQuantity(q => Math.max(1, q - 1))}
                            />
                        </>
                    )}

                    {inCart && cartItem && (
                        <View style={styles.inCartInfo}>
                            <Text style={styles.inCartIcon}>✓</Text>
                            <Text style={styles.inCartText}>
                                {cartItem.quantity} item{cartItem.quantity > 1 ? 's' : ''} in your cart
                            </Text>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Bottom CTA */}
            <View style={styles.bottomBar}>
                <View style={styles.bottomPrice}>
                    <Text style={styles.bottomPriceLabel}>Total Price</Text>
                    <Text style={styles.bottomPriceValue}>
                        ${(product.price * (inCart ? cartItem?.quantity || 1 : selectedQuantity)).toFixed(2)}
                    </Text>
                </View>
                {inCart ? (
                    <Button
                        title="Go to Cart"
                        icon="🛒"
                        onPress={() => navigation.navigate('CartTab')}
                        style={styles.ctaButton}
                    />
                ) : (
                    <Button
                        title="Add to Cart"
                        icon="🛒"
                        onPress={handleAddToCart}
                        style={styles.ctaButton}
                    />
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    errorContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
    errorText: {
        ...typography.h3,
        color: colors.textMuted,
    },
    backButton: {
        position: 'absolute',
        top: 16,
        left: 16,
        zIndex: 10,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.medium,
    },
    backIcon: {
        fontSize: 22,
        color: colors.text,
    },
    imageContainer: {
        height: 300,
        backgroundColor: colors.primarySurface,
        alignItems: 'center',
        justifyContent: 'center',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    image: {
        fontSize: 120,
    },
    badge: {
        position: 'absolute',
        top: 20,
        right: 20,
        backgroundColor: colors.primary,
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 12,
    },
    badgeText: {
        ...typography.captionBold,
        color: colors.textOnPrimary,
    },
    infoSection: {
        padding: 24,
    },
    nameRow: {
        marginBottom: 12,
    },
    name: {
        ...typography.h2,
        color: colors.text,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 6,
    },
    stars: {
        fontSize: 16,
        color: colors.star,
    },
    rating: {
        ...typography.bodyBold,
        color: colors.text,
    },
    reviews: {
        ...typography.body,
        color: colors.textMuted,
    },
    priceContainer: {
        marginBottom: 20,
    },
    price: {
        ...typography.price,
        color: colors.primary,
        fontSize: 28,
    },
    discountRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginTop: 4,
    },
    originalPrice: {
        ...typography.body,
        color: colors.textMuted,
        textDecorationLine: 'line-through',
    },
    discountBadge: {
        backgroundColor: colors.errorLight,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    discountText: {
        ...typography.captionBold,
        color: colors.error,
    },
    divider: {
        height: 1,
        backgroundColor: colors.divider,
        marginVertical: 20,
    },
    sectionTitle: {
        ...typography.subtitle,
        color: colors.text,
        marginBottom: 12,
        marginTop: 8,
    },
    description: {
        ...typography.body,
        color: colors.textSecondary,
        lineHeight: 24,
    },
    featuresContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    featureChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.successLight,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 10,
        gap: 6,
    },
    featureCheck: {
        color: colors.success,
        fontWeight: '700',
    },
    featureText: {
        ...typography.captionBold,
        color: colors.success,
    },
    inCartInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.successLight,
        padding: 16,
        borderRadius: 14,
        marginTop: 20,
        gap: 10,
    },
    inCartIcon: {
        fontSize: 18,
        color: colors.success,
        fontWeight: '700',
    },
    inCartText: {
        ...typography.bodyBold,
        color: colors.success,
    },
    bottomBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 20,
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.borderLight,
        ...shadows.large,
    },
    bottomPrice: {
        flex: 1,
    },
    bottomPriceLabel: {
        ...typography.caption,
        color: colors.textMuted,
    },
    bottomPriceValue: {
        ...typography.price,
        color: colors.text,
    },
    ctaButton: {
        flex: 1,
        marginLeft: 16,
    },
});

export default ProductDetailScreen;
