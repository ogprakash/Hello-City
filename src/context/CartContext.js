import React, { createContext, useContext, useReducer, useMemo } from 'react';

const CartContext = createContext();

const generateCustomSkinId = (brand, model, design) =>
    `custom_skin_${brand}_${model}_${design}`;

const cartReducer = (state, action) => {
    switch (action.type) {
        case 'ADD_TO_CART': {
            const item = action.payload;
            const itemId = item.type === 'custom_skin'
                ? generateCustomSkinId(item.brand, item.model, item.design)
                : item.id;

            const existingIndex = state.items.findIndex(
                i => {
                    if (i.type === 'custom_skin' && item.type === 'custom_skin') {
                        return i.id === itemId;
                    }
                    return i.id === item.id;
                },
            );

            if (existingIndex >= 0) {
                const newItems = [...state.items];
                newItems[existingIndex] = {
                    ...newItems[existingIndex],
                    quantity: newItems[existingIndex].quantity + 1,
                };
                return { ...state, items: newItems };
            }

            return {
                ...state,
                items: [
                    ...state.items,
                    {
                        ...item,
                        id: itemId,
                        type: item.type || 'product',
                        quantity: 1,
                    },
                ],
            };
        }
        case 'REMOVE_FROM_CART':
            return {
                ...state,
                items: state.items.filter(item => item.id !== action.payload),
            };
        case 'UPDATE_QUANTITY': {
            if (action.payload.quantity <= 0) {
                return {
                    ...state,
                    items: state.items.filter(item => item.id !== action.payload.id),
                };
            }
            return {
                ...state,
                items: state.items.map(item =>
                    item.id === action.payload.id
                        ? { ...item, quantity: action.payload.quantity }
                        : item,
                ),
            };
        }
        case 'CLEAR_CART':
            return { ...state, items: [] };
        default:
            return state;
    }
};

export const CartProvider = ({ children }) => {
    const [state, dispatch] = useReducer(cartReducer, { items: [] });

    const addToCart = product => {
        dispatch({ type: 'ADD_TO_CART', payload: product });
    };

    const removeFromCart = productId => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
    };

    const updateQuantity = (productId, quantity) => {
        dispatch({
            type: 'UPDATE_QUANTITY',
            payload: { id: productId, quantity },
        });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    const isInCart = productId => {
        return state.items.some(item => item.id === productId);
    };

    const cartTotal = useMemo(
        () =>
            state.items.reduce(
                (total, item) => total + item.price * item.quantity,
                0,
            ),
        [state.items],
    );

    const cartCount = useMemo(
        () => state.items.reduce((count, item) => count + item.quantity, 0),
        [state.items],
    );

    const value = useMemo(
        () => ({
            items: state.items,
            cartTotal,
            cartCount,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            isInCart,
        }),
        [state.items, cartTotal, cartCount],
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
