import React, { createContext, useContext, useState, ReactNode } from 'react';

// Mock types
export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
}

export interface Organization {
    id: string;
    name: string;
    role: 'admin' | 'member';
    type: 'startup' | 'consulting' | 'accelerator' | 'kocc';
}

interface AuthContextType {
    isAuthenticated: boolean;
    user: User | null;
    organizations: Organization[];
    currentOrg: Organization | null;
    login: (email: string) => void;
    logout: () => void;
    createOrg: (name: string, type: 'startup' | 'consulting' | 'accelerator' | 'kocc') => void;
    joinOrg: (name: string) => void;
    selectOrg: (orgId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [organizations, setOrganizations] = useState<Organization[]>([
        { id: '1', name: '(주)월드뷰에이아이', role: 'admin', type: 'startup' },
        { id: '2', name: '(주)메이키스트엑스', role: 'admin', type: 'consulting' },
        { id: '3', name: 'KOC', role: 'admin', type: 'accelerator' },
        { id: '4', name: 'KOCC AI매칭센터', role: 'admin', type: 'kocc' }
    ]);
    const [currentOrg, setCurrentOrg] = useState<Organization | null>(null);

    const login = (email: string) => {
        setIsAuthenticated(true);
        setUser({
            id: 'abc-123',
            name: '홍길동',
            email: email,
            avatar: 'https://ui-avatars.com/api/?name=Hong+GilDong&background=0284c7&color=fff'
        });
    };

    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
    };

    const createOrg = (name: string, type: 'startup' | 'consulting' | 'accelerator' | 'kocc') => {
        const newOrg: Organization = {
            id: Date.now().toString(),
            name,
            role: 'admin',
            type
        };
        setOrganizations([...organizations, newOrg]);
    };

    const joinOrg = (name: string) => {
        const newOrg: Organization = {
            id: Date.now().toString(),
            name: name, // In real app, this would be fetched
            role: 'member',
            type: 'startup' // Default type for joined organizations for now
        };
        setOrganizations([...organizations, newOrg]);
    };

    const selectOrg = (orgId: string) => {
        const org = organizations.find(o => o.id === orgId);
        if (org) {
            setCurrentOrg(org);
            setIsAuthenticated(true); // Auto-authenticate for prototype flow
            if (!user) {
                setUser({
                    id: 'abc-123',
                    name: '홍길동',
                    email: 'demo@c-platform.com',
                    avatar: 'https://ui-avatars.com/api/?name=Hong+GilDong&background=0284c7&color=fff'
                });
            }
        }
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, organizations, currentOrg, login, logout, createOrg, joinOrg, selectOrg }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
