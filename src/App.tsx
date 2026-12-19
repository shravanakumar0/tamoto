import React, { useState, useEffect } from 'react';
import { Page, Language, Theme, SensorData, HistoryItem, FarmerProfile } from './types';
import { translations } from './data/translations';
import { 
  initialFarmerProfile, 
  defaultSensorData, 
  initialHistoryData 
} from './data/mockData';
import { Navbar } from './components/Navbar';
import { LoginPage, LoginCredentials } from './components/LoginPage';
import { HomePage } from './components/HomePage';
import { FarmMonitoringPage } from './components/FarmMonitoringPage';
import { DiseaseDetectionPage } from './components/DiseaseDetectionPage';
import { HistoryPage } from './components/HistoryPage';
import { TrendsPage } from './components/TrendsPage';
import { RecommendationsPage } from './components/RecommendationsPage';
import { Sprout } from 'lucide-react';

export default function App() {
  // Theme state with localStorage sync
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('agro_theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Language state with localStorage sync
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('agro_lang');
    return saved === 'kn' ? 'kn' : 'en';
  });

  // Auth state with localStorage sync
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem('agro_logged_in') === 'true';
  });

  // Current active navigation page
  const [currentPage, setCurrentPage] = useState<Page>('home');

  // Farmer profile persisted for the currently logged-in person
  const [farmer, setFarmer] = useState<FarmerProfile>(() => {
    const saved = localStorage.getItem('agro_farmer');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Partial<FarmerProfile>;
        if (parsed && typeof parsed.nameEn === 'string' && parsed.nameEn.trim()) {
          return { ...initialFarmerProfile, ...parsed };
        }
      } catch {
        // fallback to neutral profile
      }
    }
    return initialFarmerProfile;
  });

  // Sensor microclimate telemetry state
  const [sensorData, setSensorData] = useState<SensorData>(() => {
    const saved = localStorage.getItem('agro_sensors');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return defaultSensorData;
  });

  // Disease diagnosis history
  const [historyList, setHistoryList] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('agro_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // fallback
      }
    }
    return initialHistoryData;
  });

  // Sync theme changes to HTML document element
  useEffect(() => {
    localStorage.setItem('agro_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Sync language changes to localStorage
  useEffect(() => {
    localStorage.setItem('agro_lang', language);
  }, [language]);

  // Sync history changes
  useEffect(() => {
    localStorage.setItem('agro_history', JSON.stringify(historyList));
  }, [historyList]);

  // Sync sensor changes
  useEffect(() => {
    localStorage.setItem('agro_sensors', JSON.stringify(sensorData));
  }, [sensorData]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLoginSuccess = (credentials: LoginCredentials) => {
    const nextFarmer: FarmerProfile = {
      ...initialFarmerProfile,
      id: credentials.farmerId,
      nameEn: credentials.name,
      nameKn: credentials.name,
      locationEn: credentials.location || initialFarmerProfile.locationEn,
      locationKn: credentials.location || initialFarmerProfile.locationKn,
      farmAreaEn: credentials.farmArea || initialFarmerProfile.farmAreaEn,
      farmAreaKn: credentials.farmArea || initialFarmerProfile.farmAreaKn,
      phone: '',
    };

    setFarmer(nextFarmer);
    setIsLoggedIn(true);
    setCurrentPage('home');

    if (credentials.rememberMe) {
      localStorage.setItem('agro_logged_in', 'true');
      localStorage.setItem('agro_farmer', JSON.stringify(nextFarmer));
    } else {
      localStorage.removeItem('agro_logged_in');
      localStorage.removeItem('agro_farmer');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setFarmer(initialFarmerProfile);
    localStorage.removeItem('agro_logged_in');
    localStorage.removeItem('agro_farmer');
  };

  const handleSaveToHistory = (record: HistoryItem) => {
    setHistoryList((prev) => [record, ...prev]);
  };

  const handleClearHistory = () => {
    setHistoryList([]);
    localStorage.removeItem('agro_history');
  };

  const t = translations[language];

  // If not logged in, render the login page
  if (!isLoggedIn) {
    return (
      <LoginPage
        onLoginSuccess={handleLoginSuccess}
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        toggleTheme={toggleTheme}
      />
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors flex flex-col justify-between selection:bg-emerald-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        toggleTheme={toggleTheme}
        onLogout={handleLogout}
        farmer={farmer}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {currentPage === 'home' && (
          <HomePage
            setCurrentPage={setCurrentPage}
            language={language}
            farmer={farmer}
            sensorData={sensorData}
            latestScan={historyList[0]}
          />
        )}

        {currentPage === 'monitoring' && (
          <FarmMonitoringPage
            language={language}
            sensorData={sensorData}
            setSensorData={setSensorData}
          />
        )}

        {currentPage === 'disease' && (
          <DiseaseDetectionPage
            language={language}
            onSaveToHistory={handleSaveToHistory}
          />
        )}

        {currentPage === 'trends' && (
          <TrendsPage
            language={language}
          />
        )}

        {currentPage === 'history' && (
          <HistoryPage
            language={language}
            historyList={historyList}
            onClearHistory={handleClearHistory}
          />
        )}

        {currentPage === 'recommendations' && (
          <RecommendationsPage
            language={language}
            sensorData={sensorData}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 py-6 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-emerald-600 flex items-center justify-center text-white">
              <Sprout className="w-3.5 h-3.5" />
            </div>
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">
              {t.appName}
            </span>
            <span>·</span>
            <span>AI-Based Tomato Leaf Disease Prediction and Smart Agriculture Monitoring</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="tabular-nums">Sensor Telemetry Online</span>
            <span>·</span>
            <span>Karnataka Precision Agro Node</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
