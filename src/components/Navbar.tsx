import React, { useState } from 'react';
import { Page, Language, Theme, FarmerProfile } from '../types';
import { translations } from '../data/translations';
import { 
  Sprout, 
  Activity, 
  Scan, 
  LineChart, 
  History, 
  Lightbulb, 
  Moon, 
  Sun, 
  LogOut, 
  Menu, 
  X,
  Languages
} from 'lucide-react';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
  onLogout: () => void;
  farmer: FarmerProfile;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  language,
  setLanguage,
  theme,
  toggleTheme,
  onLogout,
  farmer
}) => {
  const t = translations[language];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { page: Page; label: string; icon: React.ReactNode }[] = [
    { page: 'home', label: t.navHome, icon: <Sprout className="w-4 h-4" /> },
    { page: 'monitoring', label: t.navMonitoring, icon: <Activity className="w-4 h-4" /> },
    { page: 'disease', label: t.navDisease, icon: <Scan className="w-4 h-4" /> },
    { page: 'trends', label: t.navTrends, icon: <LineChart className="w-4 h-4" /> },
    { page: 'history', label: t.navHistory, icon: <History className="w-4 h-4" /> },
    { page: 'recommendations', label: t.navRecommendations, icon: <Lightbulb className="w-4 h-4" /> },
  ];

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/90 dark:bg-neutral-900/90 border-b border-emerald-900/10 dark:border-emerald-500/15 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Zone 1: Single text element wordmark with subtle leaf emblem */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-emerald-600 dark:bg-emerald-500 flex items-center justify-center text-white shadow-sm">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <button 
              onClick={() => handleNavClick('home')} 
              className="text-left group cursor-pointer focus:outline-none"
            >
              <span className="block text-lg font-bold tracking-tight text-neutral-900 dark:text-neutral-50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {t.appName}
              </span>
            </button>
          </div>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <button
                  key={item.page}
                  onClick={() => handleNavClick(item.page)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold'
                      : 'text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-50 hover:bg-neutral-100/60 dark:hover:bg-neutral-800/60'
                  }`}
                >
                  <span className={isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Actions (Language Switcher, Theme Toggle, Farmer Badge, Logout) */}
          <div className="hidden sm:flex items-center gap-2">
            {/* Language Switch: English | ಕನ್ನಡ */}
            <div className="flex items-center p-0.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-100/80 dark:bg-neutral-800/80 text-xs">
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer font-medium ${
                  language === 'en'
                    ? 'bg-white dark:bg-neutral-700 text-emerald-700 dark:text-emerald-300 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                }`}
                title="Switch to English"
              >
                English
              </button>
              <span className="text-neutral-300 dark:text-neutral-600 px-0.5">|</span>
              <button
                onClick={() => setLanguage('kn')}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer font-medium ${
                  language === 'kn'
                    ? 'bg-white dark:bg-neutral-700 text-emerald-700 dark:text-emerald-300 shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white'
                }`}
                title="ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಿ"
              >
                ಕನ್ನಡ
              </button>
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="p-2 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              title={theme === 'dark' ? "Light Mode" : "Dark Mode"}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-neutral-700" />
              )}
            </button>

            {/* Farmer badge preview */}
            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <div className="text-right">
                <span className="block text-xs font-semibold text-neutral-900 dark:text-neutral-100 leading-tight">
                  {language === 'kn' ? farmer.nameKn : farmer.nameEn}
                </span>
                <span className="block text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                  {farmer.id}
                </span>
              </div>
            </div>

            {/* Logout button */}
            <button
              onClick={onLogout}
              className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors cursor-pointer"
              title={t.logout}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{t.logout}</span>
            </button>
          </div>

          {/* Mobile menu hamburger button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setLanguage(language === 'en' ? 'kn' : 'en')}
              className="px-2 py-1 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 rounded-md text-emerald-700 dark:text-emerald-400"
            >
              {language === 'en' ? 'ಕನ್ನಡ' : 'EN'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 pt-3 pb-5 space-y-1">
          <div className="flex items-center justify-between pb-3 mb-2 border-b border-neutral-100 dark:border-neutral-800">
            <div>
              <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                {language === 'kn' ? farmer.nameKn : farmer.nameEn}
              </p>
              <p className="text-xs text-neutral-500 tabular-nums">{farmer.id}</p>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 rounded-md"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.logout}</span>
            </button>
          </div>

          {navItems.map((item) => (
            <button
              key={item.page}
              onClick={() => handleNavClick(item.page)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm font-medium rounded-lg text-left cursor-pointer ${
                currentPage === item.page
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold'
                  : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              <span className={currentPage === item.page ? 'text-emerald-600 dark:text-emerald-400' : 'text-neutral-400'}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
