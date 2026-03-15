import React, { createContext, useContext, useReducer, useMemo, useCallback } from 'react';

const AuthContext = createContext();

const initialState = {
    user: null,
    isGuest: false,
    isLoggedIn: false,
    isLoading: false,
    phone: '',
};

const authReducer = (state, action) => {
    switch (action.type) {
        case 'SET_PHONE':
            return { ...state, phone: action.payload };
        case 'LOGIN_START':
            return { ...state, isLoading: true };
        case 'LOGIN_SUCCESS':
            return {
                ...state,
                isLoading: false,
                isLoggedIn: true,
                isGuest: false,
                user: action.payload,
            };
        case 'LOGIN_FAIL':
            return { ...state, isLoading: false };
        case 'CONTINUE_AS_GUEST':
            return {
                ...state,
                isGuest: true,
                isLoggedIn: false,
                user: null,
            };
        case 'LOGOUT':
            return { ...initialState };
        case 'UPDATE_PROFILE':
            return {
                ...state,
                user: { ...state.user, ...action.payload },
            };
        default:
            return state;
    }
};

export const AuthProvider = ({ children }) => {
    const [state, dispatch] = useReducer(authReducer, initialState);

    const setPhone = useCallback(phone => {
        dispatch({ type: 'SET_PHONE', payload: phone });
    }, []);

    const sendOtp = useCallback(async phone => {
        // Mock OTP sending — always succeeds
        dispatch({ type: 'SET_PHONE', payload: phone });
        return true;
    }, []);

    const verifyOtp = useCallback(async (phone, otp) => {
        dispatch({ type: 'LOGIN_START' });

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Mock verification — any 4-digit OTP succeeds
        if (otp && otp.length === 4) {
            const user = {
                id: `user_${Date.now()}`,
                phone: phone || state.phone,
                name: 'HelloCity User',
                email: '',
                createdAt: new Date().toISOString(),
                orders: [],
            };
            dispatch({ type: 'LOGIN_SUCCESS', payload: user });
            return { success: true };
        }

        dispatch({ type: 'LOGIN_FAIL' });
        return { success: false, error: 'Invalid OTP' };
    }, [state.phone]);

    const continueAsGuest = useCallback(() => {
        dispatch({ type: 'CONTINUE_AS_GUEST' });
    }, []);

    const logout = useCallback(() => {
        dispatch({ type: 'LOGOUT' });
    }, []);

    const updateProfile = useCallback(updates => {
        dispatch({ type: 'UPDATE_PROFILE', payload: updates });
    }, []);

    const value = useMemo(
        () => ({
            user: state.user,
            isGuest: state.isGuest,
            isLoggedIn: state.isLoggedIn,
            isLoading: state.isLoading,
            isAuthenticated: state.isLoggedIn || state.isGuest,
            phone: state.phone,
            setPhone,
            sendOtp,
            verifyOtp,
            continueAsGuest,
            logout,
            updateProfile,
        }),
        [state, setPhone, sendOtp, verifyOtp, continueAsGuest, logout, updateProfile],
    );

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
