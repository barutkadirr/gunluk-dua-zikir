
import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { SplashScreen } from './screens/SplashScreen';
import { HomeScreen } from './screens/HomeScreen';
import { DuaListScreen } from './screens/DuaListScreen';
import { DuaDetailScreen } from './screens/DuaDetailScreen';
import { ZikirScreen } from './screens/ZikirScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { PremiumScreen } from './screens/PremiumScreen';
import { RamadanScreen } from './screens/RamadanScreen';
import { OfflineScreen } from './screens/OfflineScreen';
import { MenuScreen } from './screens/MenuScreen';
import { QiblaScreen } from './screens/QiblaScreen';
import { MosqueListScreen } from './screens/MosqueListScreen';
import { KazaScreen } from './screens/KazaScreen';
import { HatimScreen } from './screens/HatimScreen';
import { AssistantScreen } from './screens/AssistantScreen';
import { EsmaulHusnaScreen } from './screens/EsmaulHusnaScreen';
import { CalendarScreen } from './screens/CalendarScreen';
import { TabType, AppSettings, Dua } from './types';
import { PRAYERS, RAMADAN_PRAYERS, RAMADAN_QUOTES } from './constants';
import { translateDua, translateQuote, UI_TRANSLATIONS } from './services/TranslationService';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedDua, setSelectedDua] = useState<Dua | null>(null);
  const [showPremium, setShowPremium] = useState(false);
  const [translatedPrayers, setTranslatedPrayers] = useState<Dua[]>(PRAYERS);
  const [translatedRamadanPrayers, setTranslatedRamadanPrayers] = useState<Dua[]>(RAMADAN_PRAYERS);
  const [translatedQuotes, setTranslatedQuotes] = useState(RAMADAN_QUOTES);
  const [isTranslating, setIsTranslating] = useState(false);
  
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('app_settings');
    return saved ? JSON.parse(saved) : {
      notificationsEnabled: true,
      notificationTime: '09:00',
      isPremium: false,
      selectedCity: '',
      language: 'tr',
    };
  });

  const t = useCallback((key: string) => {
    const lang = settings.language;
    return UI_TRANSLATIONS[lang]?.[key] || UI_TRANSLATIONS['en']?.[key] || key;
  }, [settings.language]);

  const translateAllContent = useCallback(async (lang: string) => {
    if (lang === 'tr') {
      setTranslatedPrayers(PRAYERS);
      setTranslatedRamadanPrayers(RAMADAN_PRAYERS);
      setTranslatedQuotes(RAMADAN_QUOTES);
      return;
    }

    setIsTranslating(true);
    try {
      const promises = PRAYERS.map(dua => translateDua(dua, lang));
      const results = await Promise.all(promises);
      setTranslatedPrayers(results);

      const rPromises = RAMADAN_PRAYERS.map(dua => translateDua(dua, lang));
      const rResults = await Promise.all(rPromises);
      setTranslatedRamadanPrayers(rResults);

      const qPromises = RAMADAN_QUOTES.map(q => translateQuote(q, lang));
      const qResults = await Promise.all(qPromises);
      setTranslatedQuotes(qResults);

    } catch (e) {
      console.error("Global translation error", e);
    } finally {
      setIsTranslating(false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('app_settings', JSON.stringify(settings));
    translateAllContent(settings.language);
  }, [settings.language, translateAllContent]);

  useEffect(() => {
    checkConnectivity();
    window.addEventListener('online', () => setIsOffline(false));
    window.addEventListener('offline', () => setIsOffline(true));
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('online', () => setIsOffline(false));
      window.removeEventListener('offline', () => setIsOffline(true));
    };
  }, []);

  const checkConnectivity = () => {
    const online = navigator.onLine;
    setIsOffline(!online);
    return online;
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const handlePurchase = () => {
    updateSettings({ isPremium: true });
    setShowPremium(false);
  };

  if (isOffline && !loading) {
    return <OfflineScreen onRetry={() => checkConnectivity()} onClose={() => {}} />;
  }

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <>
      <Layout activeTab={activeTab} onTabChange={setActiveTab} t={t}>
        {isTranslating && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[200] bg-emerald-600 text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-lg animate-bounce">
            {settings.language.toUpperCase()} Translating...
          </div>
        )}
        
        {activeTab === 'home' && (
          <HomeScreen 
            isPremium={settings.isPremium} 
            selectedCity={settings.selectedCity}
            onCityChange={(city) => updateSettings({ selectedCity: city })}
            onZikirClick={() => setActiveTab('zikir')} 
            onAssistantClick={() => setActiveTab('assistant')}
            prayers={translatedPrayers}
            quotes={translatedQuotes}
            t={t}
          />
        )}
        {activeTab === 'prayers' && (
          <DuaListScreen prayers={translatedPrayers} onDuaClick={setSelectedDua} t={t} />
        )}
        {activeTab === 'zikir' && <ZikirScreen t={t} />}
        {activeTab === 'settings' && (
          <SettingsScreen 
            settings={settings} 
            updateSettings={updateSettings}
            onPremiumClick={() => setShowPremium(true)}
            t={t}
          />
        )}
        {activeTab === 'ramadan' && (
          <RamadanScreen 
            isPremium={settings.isPremium}
            selectedCity={settings.selectedCity}
            onCityChange={(city) => updateSettings({ selectedCity: city })}
            onDuaClick={setSelectedDua}
            onZikirClick={() => setActiveTab('zikir')}
            prayers={translatedRamadanPrayers}
            t={t}
          />
        )}
        {activeTab === 'menu' && (
          <MenuScreen 
            onTabChange={setActiveTab} 
            isPremium={settings.isPremium} 
            onPremiumClick={() => setShowPremium(true)} 
            t={t}
          />
        )}
        {activeTab === 'qibla' && <QiblaScreen t={t} />}
        {activeTab === 'kazalar' && <KazaScreen t={t} />}
        {activeTab === 'hatim' && <HatimScreen t={t} />}
        {activeTab === 'mosques' && <MosqueListScreen isPremium={settings.isPremium} onPremiumClick={() => setShowPremium(true)} t={t} />}
        {activeTab === 'assistant' && <AssistantScreen t={t} lang={settings.language} />}
        {activeTab === 'esmaulhusna' && <EsmaulHusnaScreen t={t} />}
        {activeTab === 'calendar' && <CalendarScreen t={t} />}
      </Layout>

      {selectedDua && (
        <DuaDetailScreen 
          dua={selectedDua} 
          onBack={() => setSelectedDua(null)} 
          t={t}
        />
      )}

      {showPremium && (
        <PremiumScreen 
          onClose={() => setShowPremium(false)} 
          onPurchase={handlePurchase}
        />
      )}
    </>
  );
};

export default App;
