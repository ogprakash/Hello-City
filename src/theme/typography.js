import { Platform } from 'react-native';

const fontFamily = Platform.select({
    ios: 'System',
    android: 'Roboto',
});

export const typography = {
    h1: {
        fontFamily,
        fontSize: 32,
        fontWeight: '800',
        lineHeight: 40,
        letterSpacing: -0.5,
    },
    h2: {
        fontFamily,
        fontSize: 24,
        fontWeight: '700',
        lineHeight: 32,
        letterSpacing: -0.3,
    },
    h3: {
        fontFamily,
        fontSize: 20,
        fontWeight: '700',
        lineHeight: 28,
    },
    subtitle: {
        fontFamily,
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 24,
    },
    body: {
        fontFamily,
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 22,
    },
    bodyBold: {
        fontFamily,
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 22,
    },
    caption: {
        fontFamily,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
    },
    captionBold: {
        fontFamily,
        fontSize: 12,
        fontWeight: '600',
        lineHeight: 18,
    },
    button: {
        fontFamily,
        fontSize: 16,
        fontWeight: '700',
        lineHeight: 24,
        letterSpacing: 0.5,
    },
    price: {
        fontFamily,
        fontSize: 20,
        fontWeight: '800',
        lineHeight: 28,
    },
    priceSmall: {
        fontFamily,
        fontSize: 16,
        fontWeight: '700',
        lineHeight: 24,
    },
};
