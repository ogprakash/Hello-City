import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { colors, typography, shadows } from '../theme';

const SearchBar = ({ value, onChangeText, placeholder = 'Search products...' }) => {
    return (
        <View style={styles.container}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors.textMuted}
                returnKeyType="search"
            />
            {value ? (
                <TouchableOpacity onPress={() => onChangeText('')}>
                    <Text style={styles.clearIcon}>✕</Text>
                </TouchableOpacity>
            ) : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 4,
        marginHorizontal: 20,
        marginVertical: 8,
        ...shadows.medium,
    },
    searchIcon: {
        fontSize: 18,
        marginRight: 10,
    },
    input: {
        flex: 1,
        ...typography.body,
        color: colors.text,
        paddingVertical: 12,
    },
    clearIcon: {
        fontSize: 16,
        color: colors.textMuted,
        padding: 4,
    },
});

export default SearchBar;
