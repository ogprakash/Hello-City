import React from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    Alert,
} from 'react-native';
import { colors, typography, shadows } from '../theme';
import { getBrandById } from '../data/brands';
import { getModelById } from '../data/models';
import { getSkinById } from '../data/skins';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';

const SkinPreviewScreen = ({ route, navigation }) => {
    const { brandId, modelId, skinId } = route.params;
    const brand = getBrandById(brandId);
    const model = getModelById(modelId);
    const skin = getSkinById(skinId);
    const { addToCart, isInCart } = useCart();

    const customSkinId = `custom_skin_${brandId}_${modelId}_${skinId}`;
    const inCart = isInCart(customSkinId);

    const handleAddToCart = () => {
        addToCart({
            id: customSkinId,
            name: `${skin.name} Skin`,
            type: 'custom_skin',
            brand: brand?.name || brandId,
            model: model?.name || modelId,
            design: skin?.name || skinId,
            price: skin?.price || 0,
            image: skin?.icon || '🎨',
        });
        Alert.alert(
            'Added to Cart! 🎉',
            `${skin.name} skin for ${brand?.name} ${model?.name} has been added to your cart.`,
            [
                { text: 'Continue Shopping', onPress: () => navigation.popToTop() },
                { text: 'Go to Cart', onPress: () => navigation.navigate('CartTab') },
            ],
        );
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                    activeOpacity={0.7}>
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <View style={styles.headerCenter}>
                    <Text style={styles.headerTitle}>Preview</Text>
                    <Text style={styles.stepText}>Step 4 of 4</Text>
                </View>
                <View style={styles.headerSpacer} />
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: '100%' }]} />
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}>
                {/* Skin Preview */}
                <View style={styles.previewCard}>
                    <View style={styles.skinPreviewContainer}>
                        <Text style={styles.skinPreviewIcon}>{skin?.icon || '🎨'}</Text>
                    </View>
                    <Text style={styles.skinName}>{skin?.name || 'Custom Skin'}</Text>
                    <Text style={styles.skinCategory}>{skin?.category || 'Design'}</Text>
                </View>

                {/* Details Card */}
                <View style={styles.detailsCard}>
                    <Text style={styles.detailsTitle}>Your Selection</Text>

                    <View style={styles.detailRow}>
                        <View style={styles.detailIconContainer}>
                            <Text style={styles.detailIcon}>{brand?.icon || '📱'}</Text>
                        </View>
                        <View style={styles.detailInfo}>
                            <Text style={styles.detailLabel}>Brand</Text>
                            <Text style={styles.detailValue}>{brand?.name || brandId}</Text>
                        </View>
                    </View>

                    <View style={styles.detailDivider} />

                    <View style={styles.detailRow}>
                        <View style={styles.detailIconContainer}>
                            <Text style={styles.detailIcon}>📱</Text>
                        </View>
                        <View style={styles.detailInfo}>
                            <Text style={styles.detailLabel}>Model</Text>
                            <Text style={styles.detailValue}>{model?.name || modelId}</Text>
                        </View>
                    </View>

                    <View style={styles.detailDivider} />

                    <View style={styles.detailRow}>
                        <View style={styles.detailIconContainer}>
                            <Text style={styles.detailIcon}>{skin?.icon || '🎨'}</Text>
                        </View>
                        <View style={styles.detailInfo}>
                            <Text style={styles.detailLabel}>Design</Text>
                            <Text style={styles.detailValue}>{skin?.name || skinId}</Text>
                        </View>
                    </View>
                </View>

                {/* Price Card */}
                <View style={styles.priceCard}>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Custom Skin</Text>
                        <Text style={styles.priceValue}>
                            ${skin?.price?.toFixed(2) || '0.00'}
                        </Text>
                    </View>
                    <View style={styles.priceRow}>
                        <Text style={styles.priceLabel}>Shipping</Text>
                        <Text style={styles.freeText}>FREE</Text>
                    </View>
                    <View style={styles.priceDivider} />
                    <View style={styles.priceRow}>
                        <Text style={styles.totalLabel}>Total</Text>
                        <Text style={styles.totalValue}>
                            ${skin?.price?.toFixed(2) || '0.00'}
                        </Text>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom CTA */}
            <View style={styles.bottomBar}>
                <View style={styles.bottomPrice}>
                    <Text style={styles.bottomPriceLabel}>Total Price</Text>
                    <Text style={styles.bottomPriceValue}>
                        ${skin?.price?.toFixed(2) || '0.00'}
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
    headerCenter: {
        alignItems: 'center',
    },
    headerTitle: {
        ...typography.h3,
        color: colors.text,
    },
    stepText: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: 2,
    },
    headerSpacer: {
        width: 44,
    },
    progressContainer: {
        height: 4,
        backgroundColor: colors.borderLight,
        marginHorizontal: 24,
        borderRadius: 2,
        marginBottom: 16,
    },
    progressBar: {
        height: 4,
        backgroundColor: colors.success,
        borderRadius: 2,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 120,
    },
    previewCard: {
        backgroundColor: colors.surface,
        borderRadius: 24,
        padding: 32,
        alignItems: 'center',
        marginBottom: 16,
        ...shadows.medium,
    },
    skinPreviewContainer: {
        width: 120,
        height: 120,
        borderRadius: 36,
        backgroundColor: colors.primarySurface,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    skinPreviewIcon: {
        fontSize: 60,
    },
    skinName: {
        ...typography.h2,
        color: colors.text,
        marginBottom: 4,
    },
    skinCategory: {
        ...typography.body,
        color: colors.textMuted,
    },
    detailsCard: {
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        ...shadows.small,
    },
    detailsTitle: {
        ...typography.subtitle,
        color: colors.text,
        marginBottom: 16,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },
    detailIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: colors.primarySurface,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    detailIcon: {
        fontSize: 22,
    },
    detailInfo: {
        flex: 1,
    },
    detailLabel: {
        ...typography.caption,
        color: colors.textMuted,
    },
    detailValue: {
        ...typography.bodyBold,
        color: colors.text,
    },
    detailDivider: {
        height: 1,
        backgroundColor: colors.borderLight,
        marginVertical: 4,
        marginLeft: 58,
    },
    priceCard: {
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        ...shadows.small,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    priceLabel: {
        ...typography.body,
        color: colors.textSecondary,
    },
    priceValue: {
        ...typography.bodyBold,
        color: colors.text,
    },
    freeText: {
        ...typography.bodyBold,
        color: colors.success,
    },
    priceDivider: {
        height: 1,
        backgroundColor: colors.divider,
        marginVertical: 8,
    },
    totalLabel: {
        ...typography.subtitle,
        color: colors.text,
    },
    totalValue: {
        ...typography.price,
        color: colors.primary,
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

export default SkinPreviewScreen;
