import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { fetchApi } from '../lib/api';

interface SiteSettings {
  websiteName: string;
  logo: string;
  aboutStory: string;
}

const DEFAULT_SETTINGS: SiteSettings = {
  websiteName: 'EXPLORE MENU',
  logo: '',
  aboutStory: "EXPLORE MENU delivers premium, affordable fragrances tailored to your personality and lifestyle. We believe that a great scent is more than just a fragrance—it's an invisible extension of who you are, making every entrance memorable and every exit unforgettable.",
};

interface SettingsContextType {
  settings: SiteSettings;
  updateSettings: (newSettings: Partial<SiteSettings>) => Promise<void>;
  loading: boolean;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
    const interval = setInterval(loadSettings, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadSettings = async () => {
    try {
      const data = await fetchApi('/settings');
      if (data) {
        setSettings({
          websiteName: data.websiteName || DEFAULT_SETTINGS.websiteName,
          logo: data.logo || DEFAULT_SETTINGS.logo,
          aboutStory: data.aboutStory || DEFAULT_SETTINGS.aboutStory,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const updateSettings = async (newSettings: Partial<SiteSettings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    
    try {
      await fetchApi('/settings', {
        method: 'PUT',
        body: JSON.stringify(updated)
      });
      loadSettings();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, loading }}>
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
