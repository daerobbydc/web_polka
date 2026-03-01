'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { settingsApi, SettingItem } from './api';

interface SettingsContextType {
  settings: Record<string, string>;
  loading: boolean;
  error: string | null;
  getValue: (key: string, defaultValue?: string) => string;
  getImageUrl: (key: string) => string | null;
  refreshSettings: () => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSettings = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch fresh data every time (no caching for real-time updates)
      const settingsData = await settingsApi.getAllAsObject();
      setSettings(settingsData);
    } catch (err) {
      console.error('Failed to fetch settings:', err);
      setError('Gagal memuat pengaturan');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const getValue = useCallback((key: string, defaultValue: string = ''): string => {
    return settings[key] || defaultValue;
  }, [settings]);

  const getImageUrl = useCallback((key: string): string | null => {
    const value = settings[key];
    if (!value) return null;
    
    // If it's already a full URL, return as is
    if (value.startsWith('http')) return value;
    
    // Otherwise, prepend the API base URL
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    return `${baseUrl}/storage/${value}`;
  }, [settings]);

  const refreshSettings = useCallback(async () => {
    await fetchSettings();
  }, [fetchSettings]);

  return (
    <SettingsContext.Provider 
      value={{ 
        settings, 
        loading, 
        error, 
        getValue, 
        getImageUrl,
        refreshSettings 
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
