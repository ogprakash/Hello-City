import React, { useState, useMemo } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    StatusBar,
    TouchableOpacity,
} from 'react-native';
import { colors, typography, shadows } from '../theme';
import { products, searchProducts, getProductsByCategory } from '../data/products';
import { categories } from '../data/categories';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import CategoryChip from '../components/CategoryChip';

const HomeScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const { cartCount } = useCart();

    const filteredProducts = useMemo(() => {
        let result = selectedCategory === 'all'
            ? products
            : getProductsByCategory(selectedCategory);

        if (searchQuery.trim()) {
            const searched = searchProducts(searchQuery);
            result = result.filter(p => searched.some(s => s.id === p.id));
        }

        return result;
    }, [searchQuery, selectedCategory]);

    const renderProduct = ({ item, index }) => (
        <View style={{ flex: 0.5 }}>
            <ProductCard
                product={item}
                onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
            />
        </View>
    );

    const renderHeader = () => (
        <View>
            {/* Hero Section */}
            <View style={styles.heroContainer}>
                <View style={styles.heroContent}>
                    <Text style={styles.greeting}>Hello, Shopper! 👋</Text>
                    <Text style={styles.heroTitle}>Find Your{'\n'}Perfect Product</Text>
                    <Text style={styles.heroSubtitle}>
                        Explore {products.length}+ curated products
                    </Text>
                </View>
                <View style={styles.heroDecoration}>
                    <Text style={styles.heroEmoji}>🛍️</Text>
                </View>
            </View>

            <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

            {/* Customize Zone Card */}
            <TouchableOpacity
                style={styles.customizeCard}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('CustomizeBrand')}>
                <View style={styles.customizeContent}>
                    <Text style={styles.customizeEmoji}>🎨</Text>
                    <View style={styles.customizeTextContainer}>
                        <Text style={styles.customizeTitle}>Customize Your Mobile Skin</Text>
                        <Text style={styles.customizeSubtitle}>
                            Create unique skins for your phone
                        </Text>
                    </View>
                </View>
                <View style={styles.customizeButton}>
                    <Text style={styles.customizeButtonText}>Customize →</Text>
                </View>
            </TouchableOpacity>

            {/* Marketplace Section */}
            <View style={styles.marketplaceHeader}>
                <Text style={styles.marketplaceTitle}>🏪 Marketplace</Text>
            </View>

            <CategoryChip
                categories={categories}
                selectedCategory={selectedCategory}
                onSelect={setSelectedCategory}
            />

            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                    {selectedCategory === 'all' ? 'All Products' : categories.find(c => c.id === selectedCategory)?.name}
                </Text>
                <Text style={styles.productCount}>{filteredProducts.length} items</Text>
            </View>
        </View>
    );

    const renderEmpty = () => (
        <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🔍</Text>
            <Text style={styles.emptyTitle}>No products found</Text>
            <Text style={styles.emptySubtitle}>Try a different search or category</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
            <FlatList
                data={filteredProducts}
                renderItem={renderProduct}
                keyExtractor={item => item.id}
                numColumns={2}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={renderEmpty}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                columnWrapperStyle={styles.row}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    listContent: {
        paddingBottom: 20,
    },
    row: {
        paddingHorizontal: 14,
    },
    heroContainer: {
        flexDirection: 'row',
        backgroundColor: colors.primary,
        margin: 20,
        marginBottom: 8,
        borderRadius: 24,
        padding: 24,
        overflow: 'hidden',
    },
    heroContent: {
        flex: 1,
    },
    greeting: {
        ...typography.body,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 8,
    },
    heroTitle: {
        ...typography.h1,
        color: colors.textOnPrimary,
        marginBottom: 8,
    },
    heroSubtitle: {
        ...typography.caption,
        color: 'rgba(255,255,255,0.7)',
    },
    heroDecoration: {
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
    },
    heroEmoji: {
        fontSize: 64,
    },
    // Customize Zone Card
    customizeCard: {
        backgroundColor: colors.surface,
        marginHorizontal: 20,
        marginVertical: 8,
        borderRadius: 20,
        padding: 18,
        borderWidth: 2,
        borderColor: colors.primary,
        borderStyle: 'dashed',
        ...shadows.medium,
    },
    customizeContent: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    customizeEmoji: {
        fontSize: 36,
        marginRight: 14,
    },
    customizeTextContainer: {
        flex: 1,
    },
    customizeTitle: {
        ...typography.subtitle,
        color: colors.text,
        marginBottom: 2,
    },
    customizeSubtitle: {
        ...typography.caption,
        color: colors.textMuted,
    },
    customizeButton: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingVertical: 10,
        alignItems: 'center',
    },
    customizeButtonText: {
        ...typography.button,
        color: colors.textOnPrimary,
        fontSize: 14,
    },
    // Marketplace Section
    marketplaceHeader: {
        paddingHorizontal: 20,
        paddingTop: 16,
        paddingBottom: 4,
    },
    marketplaceTitle: {
        ...typography.h3,
        color: colors.text,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 4,
    },
    sectionTitle: {
        ...typography.h3,
        color: colors.text,
    },
    productCount: {
        ...typography.caption,
        color: colors.textMuted,
    },
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyEmoji: {
        fontSize: 48,
        marginBottom: 16,
    },
    emptyTitle: {
        ...typography.h3,
        color: colors.text,
        marginBottom: 8,
    },
    emptySubtitle: {
        ...typography.body,
        color: colors.textMuted,
    },
});

export default HomeScreen;
