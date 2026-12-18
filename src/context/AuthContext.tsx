import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, getStoredToken } from '../api';
import type { User, CreatorProfile, BrandProfile } from '../types';

interface AuthContextType {
  user: User | null;
  profile: CreatorProfile | BrandProfile | null;
  setProfile: React.Dispatch<React.SetStateAction<CreatorProfile | BrandProfile | null>>;
  loading: boolean;
  error: string | null;
  login: (email: string, pass: string) => Promise<void>;
  register: (payload: {
    email: string;
    password: string;
    name: string;
    role: 'brand' | 'creator';
    termsAccepted: boolean;
  }) => Promise<void>;
  logout: () => Promise<void>;
  acceptTerms: (version?: string) => Promise<void>;
  refreshUser: () => Promise<void>;
  showTermsModal: boolean;
  setShowTermsModal: (show: boolean) => void;
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
  authModalMode: 'login' | 'register' | 'forgot';
  setAuthModalMode: (mode: 'login' | 'register' | 'forgot') => void;
  initialRole: 'brand' | 'creator';
  setInitialRole: (role: 'brand' | 'creator') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<CreatorProfile | BrandProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [showTermsModal, setShowTermsModal] = useState<boolean>(false);
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | 'forgot'>('login');
  const [initialRole, setInitialRole] = useState<'brand' | 'creator'>('brand');

  const refreshUser = async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setProfile(null);
      setLoading(false);
      return;
    }

    try {
      const data = await api.getMe();
      setUser(data.user);
      setProfile(data.profile);
      if (data.user && !data.user.termsAccepted) {
        setShowTermsModal(true);
      }
    } catch (err: any) {
      console.warn('Session verification failed:', err.message);
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, pass: string) => {
    setError(null);
    try {
      const res = await api.login(email, pass);
      setUser(res.user);
      const me = await api.getMe();
      setProfile(me.profile);
      setShowAuthModal(false);
      if (!res.user.termsAccepted) {
        setShowTermsModal(true);
      }
    } catch (err: any) {
      setError(err.message || 'Login failed.');
      throw err;
    }
  };

  const register = async (payload: {
    email: string;
    password: string;
    name: string;
    role: 'brand' | 'creator';
    termsAccepted: boolean;
  }) => {
    setError(null);
    try {
      const res = await api.register(payload);
      setUser(res.user);
      const me = await api.getMe();
      setProfile(me.profile);
      setShowAuthModal(false);
      if (!res.user.termsAccepted) {
        setShowTermsModal(true);
      }
    } catch (err: any) {
      setError(err.message || 'Registration failed.');
      throw err;
    }
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch (err) {
      // ignore
    } finally {
      setUser(null);
      setProfile(null);
      setShowTermsModal(false);
    }
  };

  const acceptTerms = async (version: string = '2026.1') => {
    try {
      const res = await api.acceptTerms(version);
      setUser(res.user);
      setShowTermsModal(false);
    } catch (err: any) {
      setError(err.message || 'Failed to accept terms.');
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        setProfile,
        loading,
        error,
        login,
        register,
        logout,
        acceptTerms,
        refreshUser,
        showTermsModal,
        setShowTermsModal,
        showAuthModal,
        setShowAuthModal,
        authModalMode,
        setAuthModalMode,
        initialRole,
        setInitialRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
