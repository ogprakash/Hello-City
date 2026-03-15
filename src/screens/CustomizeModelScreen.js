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
import { getModelsByBrand } from '../data/models';
import { getBrandById } from '../data/brands';

const CustomizeModelScreen = ({ route, navigation }) => {
    const { brandId } = route.params;
    const brand = getBrandById(brandId);
    const brandModels = getModelsByBrand(brandId);

    const renderModel = ({ item }) => (
        <TouchableOpacity
            style={styles.modelCard}
            onPress={() =>
                navigation.navigate('CustomizeSkin', {
                    brandId,
                    modelId: item.id,
                })
            }
            activeOpacity={0.8}>
            <View style={styles.modelIconContainer}>
                <Text style={styles.modelIcon}>{item.icon}</Text>
            </View>
            <View style={styles.modelInfo}>
                <Text style={styles.modelName}>{item.name}</Text>
                <Text style={styles.modelBrand}>{brand?.name}</Text>
            </View>
            <Text style={styles.arrowIcon}>›</Text>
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
                    <Text style={styles.headerTitle}>{brand?.name || 'Select Model'}</Text>
                    <Text style={styles.stepText}>Step 2 of 4</Text>
                </View>
                <View style={styles.headerSpacer} />
            </View>

            {/* Step Info */}
            <View style={styles.stepInfo}>
                <Text style={styles.stepEmoji}>{brand?.icon || '📱'}</Text>
                <Text style={styles.stepTitle}>Select Your Model</Text>
                <Text style={styles.stepSubtitle}>
                    Choose your {brand?.name || ''} model
                </Text>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <View style={[styles.progressBar, { width: '50%' }]} />
            </View>

            <FlatList
                data={brandModels}
                renderItem={renderModel}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent}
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
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    modelCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        marginVertical: 6,
        ...shadows.small,
    },
    modelIconContainer: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: colors.primarySurface,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    modelIcon: {
        fontSize: 24,
    },
    modelInfo: {
        flex: 1,
    },
    modelName: {
        ...typography.bodyBold,
        color: colors.text,
    },
    modelBrand: {
        ...typography.caption,
        color: colors.textMuted,
        marginTop: 2,
    },
    arrowIcon: {
        fontSize: 24,
        color: colors.textMuted,
        fontWeight: '300',
    },
});

export default CustomizeModelScreen;
