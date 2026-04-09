'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export interface UserProfile {
    id: string;
    username: string;
    email: string;
    avatar_url: string | null;
}

interface AuthContextType {
    user: UserProfile | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    signIn: () => Promise<void>;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'twin_user_session';

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Initialize Auth from LocalStorage
        const initAuth = () => {
            try {
                const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
                if (stored) {
                    setUser(JSON.parse(stored));
                }
            } catch (error) {
                console.error("Auth Init Error:", error);
            } finally {
                setIsLoading(false);
            }
        };

        if (typeof window !== 'undefined') {
            initAuth();
        }
    }, []);

    const signIn = async () => {
        // For the API-key version, we'll use a simple mock sign-in
        // This can be upgraded to NextAuth or any other provider later.
        const mockUser: UserProfile = {
            id: 'user_' + Math.random().toString(36).substr(2, 9),
            username: 'Neural_Explorer',
            email: 'explorer@neural.twin',
            avatar_url: null
        };
        
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(mockUser));
        setUser(mockUser);
        router.push('/chat');
    };

    const signOut = async () => {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
        setUser(null);
        router.push('/');
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
