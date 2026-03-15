import React from 'react';
import {
    ScrollView,
    TouchableOpacity,
    Text,
    StyleSheet,
} from 'react-native';
import { colors, typography } from '../theme';

const CategoryChip = ({ categories, selectedCategory, onSelect }) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.container}>
            {categories.map(category => {
                const isSelected = selectedCategory === category.id;
                return (
                    <TouchableOpacity
                        key={category.id}
                        onPress={() => onSelect(category.id)}
                        activeOpacity={0.7}
                        style={[
                            styles.chip,
                            isSelected && styles.chipSelected,
                        ]}>
                        <Text style={styles.chipIcon}>{category.icon}</Text>
                        <Text
                            style={[
                                styles.chipText,
                                isSelected && styles.chipTextSelected,
                            ]}>
                            {category.name}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        gap: 10,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 25,
        backgroundColor: colors.surface,
        borderWidth: 1.5,
        borderColor: colors.border,
        gap: 6,
    },
    chipSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    chipIcon: {
        fontSize: 16,
    },
    chipText: {
        ...typography.captionBold,
        color: colors.textSecondary,
    },
    chipTextSelected: {
        color: colors.textOnPrimary,
    },
});

export default CategoryChip;
