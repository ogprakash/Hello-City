import React from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    StatusBar,
} from 'react-native';
import { colors, typography, shadows } from '../theme';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import Button from '../components/Button';

const CartScreen = ({ navigation }) => {
    const { items, cartTotal, cartCount, updateQuantity, removeFromCart, clearCart } =
        useCart();

    const shippingCost = cartTotal > 50 ? 0 : 5.99;
    const tax = cartTotal * 0.08;
    const orderTotal = cartTotal + shippingCost + tax;

    const renderEmpty = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🛒</Text>
            <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
            <Text style={styles.emptySubtitle}>
                Looks like you haven't added anything to your cart yet
            </Text>
            <Button
                title="Start Shopping"
                onPress={() => navigation.navigate('ShopTab')}
                style={styles.shopButton}
            />
        </View>
    );

    if (items.length === 0) {
        return (
            <View style={styles.container}>
                <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>My Cart</Text>
                </View>
                {renderEmpty()}
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>My Cart</Text>
                    <Text style={styles.headerSubtitle}>{cartCount} items</Text>
                </View>
                <Button
                    title="Clear All"
                    variant="ghost"
                    size="small"
                    onPress={clearCart}
                />
            </View>

            <FlatList
                data={items}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <CartItem
                        item={item}
                        onUpdateQuantity={updateQuantity}
                        onRemove={removeFromCart}
                    />
                )}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
            />

            {/* Order Summary */}
            <View style={styles.summaryContainer}>
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryTitle}>Order Summary</Text>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Subtotal</Text>
                        <Text style={styles.summaryValue}>${cartTotal.toFixed(2)}</Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Shipping</Text>
                        <Text style={[styles.summaryValue, shippingCost === 0 && styles.freeText]}>
                            {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                        </Text>
                    </View>
                    <View style={styles.summaryRow}>
                        <Text style={styles.summaryLabel}>Tax (8%)</Text>
                        <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
                    </View>
                    {shippingCost === 0 && (
                        <View style={styles.freeShippingBanner}>
                            <Text style={styles.freeShippingText}>
                                🎉 You got free shipping!
                            </Text>
                        </View>
                    )}
                    <View style={styles.divider} />
                    <View style={styles.summaryRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>${orderTotal.toFixed(2)}</Text>
                    </View>

                    <Button
                        title="Proceed to Checkout"
                        icon="💳"
                        onPress={() => navigation.navigate('Checkout')}
                        style={styles.checkoutButton}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 12,
    },
    headerTitle: {
        ...typography.h2,
        color: colors.text,
    },
    headerSubtitle: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: 2,
    },
    listContent: {
        paddingVertical: 8,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
    },
    emptyEmoji: {
        fontSize: 72,
        marginBottom: 20,
    },
    emptyTitle: {
        ...typography.h2,
        color: colors.text,
        marginBottom: 10,
    },
    emptySubtitle: {
        ...typography.body,
        color: colors.textMuted,
        textAlign: 'center',
        marginBottom: 32,
    },
    shopButton: {
        paddingHorizontal: 40,
    },
    summaryContainer: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    summaryCard: {
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 20,
        ...shadows.medium,
    },
    summaryTitle: {
        ...typography.subtitle,
        color: colors.text,
        marginBottom: 16,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    summaryLabel: {
        ...typography.body,
        color: colors.textSecondary,
    },
    summaryValue: {
        ...typography.bodyBold,
        color: colors.text,
    },
    freeText: {
        color: colors.success,
    },
    freeShippingBanner: {
        backgroundColor: colors.successLight,
        padding: 10,
        borderRadius: 10,
        alignItems: 'center',
        marginVertical: 8,
    },
    freeShippingText: {
        ...typography.captionBold,
        color: colors.success,
    },
    divider: {
        height: 1,
        backgroundColor: colors.divider,
        marginVertical: 12,
    },
    totalLabel: {
        ...typography.subtitle,
        color: colors.text,
    },
    totalValue: {
        ...typography.price,
        color: colors.primary,
    },
    checkoutButton: {
        marginTop: 16,
    },
});

export default CartScreen;
