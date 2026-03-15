import React from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { colors, typography, shadows } from '../theme';
import { skins } from '../data/skins';

const CustomizeSkinScreen = ({ route, navigation }) => {
    const { brandId, modelId } = route.params;

    const renderSkin = ({ item }) => (
        <TouchableOpacity
            style={styles.skinCard}
            onPress={() =>
                navigation.navigate('SkinPreview', {
                    brandId,
                    modelId,
                    skinId: item.id,
                })
            }
            activeOpacity={0.8}>
            <View style={styles.skinIconContainer}>
                <Text style={styles.skinIcon}>{item.icon}</Text>
            </View>
            <Text style={styles.skinName}>{item.name}</Text>
            <Text style={styles.skinCategory}>{item.category}</Text>
            <Text style={styles.skinPrice}>${item.price.toFixed(2)}</Text>
        </TouchableOpacity>
    );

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
                    <Text style={styles.headerTitle}>Pick a Design</Text>
                    <Text style={styles.stepText}>Step 3 of 4</Text>
                </View>
                <View style={styles.headerSpacer} />
            </View>

            {/* Step Info */}
            <View style={styles.stepInfo}>
                <Text style={styles.stepEmoji}>🎨</Text>
                <Text style={styles.stepTitle}>Choose Skin Design</Text>
                <Text style={styles.stepSubtitle}>
                    Select a stunning design for your skin
                </Text>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: '75%' }]} />
            </View>

            <FlatList
                data={skins}
                renderItem={renderSkin}
                keyExtractor={item => item.id}
                numColumns={2}
                contentContainerStyle={styles.listContent}
                columnWrapperStyle={styles.row}
                showsVerticalScrollIndicator={false}
            />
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
    stepInfo: {
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    stepEmoji: {
        fontSize: 40,
        marginBottom: 8,
    },
    stepTitle: {
        ...typography.h3,
        color: colors.text,
        marginBottom: 4,
    },
    stepSubtitle: {
        ...typography.body,
        color: colors.textMuted,
        textAlign: 'center',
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
        backgroundColor: colors.primary,
        borderRadius: 2,
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 20,
    },
    row: {
        justifyContent: 'space-between',
    },
    skinCard: {
        flex: 0.48,
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 16,
        marginVertical: 8,
        alignItems: 'center',
        ...shadows.medium,
    },
    skinIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 18,
        backgroundColor: colors.primarySurface,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    skinIcon: {
        fontSize: 28,
    },
    skinName: {
        ...typography.bodyBold,
        color: colors.text,
        marginBottom: 2,
        textAlign: 'center',
    },
    skinCategory: {
        ...typography.caption,
        color: colors.textMuted,
        marginBottom: 6,
    },
    skinPrice: {
        ...typography.priceSmall,
        color: colors.primary,
    },
});

export default CustomizeSkinScreen;
