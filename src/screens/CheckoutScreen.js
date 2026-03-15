import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Modal,
    StatusBar,
} from 'react-native';
import { colors, typography, shadows } from '../theme';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const CheckoutScreen = ({ navigation }) => {
    const { items, cartTotal, clearCart } = useCart();
    const [selectedPayment, setSelectedPayment] = useState('card');
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: '',
        phone: '',
    });

    const shippingCost = cartTotal > 50 ? 0 : 5.99;
    const tax = cartTotal * 0.08;
    const orderTotal = cartTotal + shippingCost + tax;

    const paymentMethods = [
        { id: 'card', icon: '💳', label: 'Credit Card' },
        { id: 'paypal', icon: '🅿️', label: 'PayPal' },
        { id: 'apple', icon: '🍎', label: 'Apple Pay' },
        { id: 'cod', icon: '💵', label: 'Cash on Delivery' },
    ];

    const handlePlaceOrder = () => {
        setShowSuccess(true);
        setTimeout(() => {
            clearCart();
            setShowSuccess(false);
            navigation.navigate('ShopTab');
        }, 3000);
    };

    const updateField = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}
                    style={styles.backButton}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Checkout</Text>
                <View style={styles.headerSpacer} />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Shipping Address */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>📦 Shipping Address</Text>
                    <View style={styles.formCard}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>Full Name</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="John Doe"
                                placeholderTextColor={colors.textMuted}
                                value={formData.name}
                                onChangeText={v => updateField('name', v)}
                            />
                        </View>
                        <View style={styles.inputGroup}>
                            <Text style={styles.inputLabel}>Address</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="123 Main Street"
                                placeholderTextColor={colors.textMuted}
                                value={formData.address}
                                onChangeText={v => updateField('address', v)}
                            />
                        </View>
                        <View style={styles.inputRow}>
                            <View style={[styles.inputGroup, { flex: 1, marginRight: 8 }]}>
                                <Text style={styles.inputLabel}>City</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="New York"
                                    placeholderTextColor={colors.textMuted}
                                    value={formData.city}
                                    onChangeText={v => updateField('city', v)}
                                />
                            </View>
                            <View style={[styles.inputGroup, { flex: 1, marginLeft: 8 }]}>
                                <Text style={styles.inputLabel}>Phone</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="+1 234 567"
                                    placeholderTextColor={colors.textMuted}
                                    keyboardType="phone-pad"
                                    value={formData.phone}
                                    onChangeText={v => updateField('phone', v)}
                                />
                            </View>
                        </View>
                    </View>
                </View>

                {/* Payment Method */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>💰 Payment Method</Text>
                    <View style={styles.paymentGrid}>
                        {paymentMethods.map(method => (
                            <TouchableOpacity
                                key={method.id}
                                onPress={() => setSelectedPayment(method.id)}
                                activeOpacity={0.7}
                                style={[
                                    styles.paymentCard,
                                    selectedPayment === method.id && styles.paymentCardSelected,
                                ]}>
                                <Text style={styles.paymentIcon}>{method.icon}</Text>
                                <Text
                                    style={[
                                        styles.paymentLabel,
                                        selectedPayment === method.id && styles.paymentLabelSelected,
                                    ]}>
                                    {method.label}
                                </Text>
                                {selectedPayment === method.id && (
                                    <View style={styles.checkCircle}>
                                        <Text style={styles.checkMark}>✓</Text>
                                    </View>
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Order Summary */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>🧾 Order Summary</Text>
                    <View style={styles.formCard}>
                        {items.map(item => (
                            <View key={item.id} style={styles.orderItem}>
                                <Text style={styles.orderItemEmoji}>{item.image || (item.type === 'custom_skin' ? '🎨' : '📦')}</Text>
                                <View style={styles.orderItemInfo}>
                                    <Text style={styles.orderItemName} numberOfLines={1}>
                                        {item.name}
                                    </Text>
                                    {item.type === 'custom_skin' && (
                                        <Text style={styles.orderItemCustom} numberOfLines={1}>
                                            {item.brand} • {item.model}
                                        </Text>
                                    )}
                                    <Text style={styles.orderItemQty}>Qty: {item.quantity}</Text>
                                </View>
                                <Text style={styles.orderItemPrice}>
                                    ${(item.price * item.quantity).toFixed(2)}
                                </Text>
                            </View>
                        ))}
                        <View style={styles.divider} />
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Subtotal</Text>
                            <Text style={styles.summaryValue}>${cartTotal.toFixed(2)}</Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Shipping</Text>
                            <Text style={[styles.summaryValue, shippingCost === 0 && { color: colors.success }]}>
                                {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                            </Text>
                        </View>
                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>Tax</Text>
                            <Text style={styles.summaryValue}>${tax.toFixed(2)}</Text>
                        </View>
                        <View style={styles.divider} />
                        <View style={styles.summaryRow}>
                            <Text style={styles.totalLabel}>Total</Text>
                            <Text style={styles.totalValue}>${orderTotal.toFixed(2)}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.bottomPadding} />
            </ScrollView>

            {/* Place Order Button */}
            <View style={styles.bottomBar}>
                <Button
                    title={`Place Order  •  $${orderTotal.toFixed(2)}`}
                    onPress={handlePlaceOrder}
                    style={styles.placeOrderButton}
                />
            </View>

            {/* Success Modal */}
            <Modal visible={showSuccess} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.successEmoji}>🎉</Text>
                        <Text style={styles.successTitle}>Order Placed!</Text>
                        <Text style={styles.successSubtitle}>
                            Your order has been placed successfully.{'\n'}Thank you for shopping with us!
                        </Text>
                        <Text style={styles.orderNumber}>
                            Order #{Math.random().toString(36).substr(2, 8).toUpperCase()}
                        </Text>
                    </View>
                </View>
            </Modal>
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
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        ...shadows.small,
    },
    backIcon: {
        fontSize: 22,
        color: colors.text,
    },
    headerTitle: {
        ...typography.h3,
        color: colors.text,
    },
    headerSpacer: {
        width: 44,
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    sectionTitle: {
        ...typography.subtitle,
        color: colors.text,
        marginBottom: 12,
    },
    formCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        ...shadows.small,
    },
    inputGroup: {
        marginBottom: 14,
    },
    inputLabel: {
        ...typography.captionBold,
        color: colors.textSecondary,
        marginBottom: 6,
    },
    input: {
        backgroundColor: colors.background,
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        ...typography.body,
        color: colors.text,
        borderWidth: 1,
        borderColor: colors.border,
    },
    inputRow: {
        flexDirection: 'row',
    },
    paymentGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    paymentCard: {
        width: '47%',
        backgroundColor: colors.surface,
        borderRadius: 14,
        padding: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: colors.border,
        position: 'relative',
        ...shadows.small,
    },
    paymentCardSelected: {
        borderColor: colors.primary,
        backgroundColor: colors.primarySurface,
    },
    paymentIcon: {
        fontSize: 28,
        marginBottom: 8,
    },
    paymentLabel: {
        ...typography.captionBold,
        color: colors.textSecondary,
    },
    paymentLabelSelected: {
        color: colors.primary,
    },
    checkCircle: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkMark: {
        color: colors.textOnPrimary,
        fontSize: 12,
        fontWeight: '700',
    },
    orderItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },
    orderItemEmoji: {
        fontSize: 28,
        marginRight: 12,
    },
    orderItemInfo: {
        flex: 1,
    },
    orderItemName: {
        ...typography.bodyBold,
        color: colors.text,
    },
    orderItemQty: {
        ...typography.caption,
        color: colors.textMuted,
    },
    orderItemCustom: {
        ...typography.caption,
        color: colors.primary,
        marginTop: 1,
    },
    orderItemPrice: {
        ...typography.bodyBold,
        color: colors.text,
    },
    divider: {
        height: 1,
        backgroundColor: colors.divider,
        marginVertical: 12,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    summaryLabel: {
        ...typography.body,
        color: colors.textSecondary,
    },
    summaryValue: {
        ...typography.bodyBold,
        color: colors.text,
    },
    totalLabel: {
        ...typography.subtitle,
        color: colors.text,
    },
    totalValue: {
        ...typography.price,
        color: colors.primary,
    },
    bottomPadding: {
        height: 100,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 20,
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.borderLight,
        ...shadows.large,
    },
    placeOrderButton: {
        width: '100%',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: colors.overlay,
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalContent: {
        backgroundColor: colors.surface,
        borderRadius: 28,
        padding: 40,
        alignItems: 'center',
        marginHorizontal: 40,
        ...shadows.large,
    },
    successEmoji: {
        fontSize: 72,
        marginBottom: 20,
    },
    successTitle: {
        ...typography.h2,
        color: colors.text,
        marginBottom: 12,
    },
    successSubtitle: {
        ...typography.body,
        color: colors.textSecondary,
        textAlign: 'center',
        marginBottom: 20,
    },
    orderNumber: {
        ...typography.captionBold,
        color: colors.primary,
        backgroundColor: colors.primarySurface,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
    },
});

export default CheckoutScreen;
