import React, { useState } from 'react';
import { Language, Theme } from '../types';
import { translations } from '../data/translations';
import { FloatingLeaves } from './FloatingLeaves';
import { 
  Sprout, 
  Lock, 
  UserCheck, 
  User,
  MapPin,
  Maximize2,
  ArrowRight, 
  Sun, 
  Moon, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles
} from 'lucide-react';

export interface LoginCredentials {
  name: string;
  farmerId: string;
  location: string;
  farmArea: string;
  rememberMe: boolean;
}

interface LoginPageProps {
  onLoginSuccess: (credentials: LoginCredentials) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  toggleTheme: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  onLoginSuccess,
  language,
  setLanguage,
  theme,
  toggleTheme
}) => {
  const t = translations[language];
  const [farmerName, setFarmerName] = useState('');
  const [farmerId, setFarmerId] = useState('');
  const [location, setLocation] = useState('');
  const [farmArea, setFarmArea] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = farmerName.trim();
    if (!trimmedName) {
      setErrorMsg(language === 'kn' ? 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ' : 'Please enter your name');
      return;
    }
    if (!password.trim()) {
      setErrorMsg(language === 'kn' ? 'ದಯವಿಟ್ಟು ಗುಪ್ತಪದ ನಮೂದಿಸಿ' : 'Please enter a password');
      return;
    }

    const generatedId =
      farmerId.trim() || `KA-AGRI-${String(Math.floor(1000 + Math.random() * 9000))}`;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      onLoginSuccess({
        name: trimmedName,
        farmerId: generatedId,
        location: location.trim(),
        farmArea: farmArea.trim(),
        rememberMe,
      });
    }, 350);
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-emerald-950 via-slate-950 to-neutral-950 text-neutral-100 p-4 sm:p-6 lg:p-8">
      {/* Decorative Agriculture Backdrop Canvas */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-emerald-600/15 blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-lime-500/15 blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-emerald-900/10 blur-[150px]" />
      </div>

      {/* Floating Animated Leaves */}
      <FloatingLeaves />

      {/* Top Controls: Language Switcher and Dark/Light Mode */}
      <header className="absolute top-4 sm:top-6 right-4 sm:right-8 z-30 flex items-center gap-3">
        <div className="flex items-center p-1 rounded-xl bg-neutral-900/80 backdrop-blur-md border border-emerald-500/20 shadow-lg text-xs">
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              language === 'en'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            English
          </button>
          <span className="text-neutral-600 px-1">|</span>
          <button
            onClick={() => setLanguage('kn')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all cursor-pointer ${
              language === 'kn'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-neutral-400 hover:text-white'
            }`}
          >
            ಕನ್ನಡ
          </button>
        </div>

        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-2.5 rounded-xl bg-neutral-900/80 backdrop-blur-md border border-emerald-500/20 text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors shadow-lg cursor-pointer"
          title={theme === 'dark' ? "Light Mode" : "Dark Mode"}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-emerald-300" />
          )}
        </button>
      </header>

      {/* Main Login Card Container */}
      <div className="relative z-20 w-full max-w-xl mx-auto">
        <div className="backdrop-blur-xl bg-neutral-900/85 border border-emerald-500/25 rounded-2xl p-6 sm:p-10 shadow-2xl shadow-emerald-950/50">
          
          {/* Brand header */}
          <div className="text-center mb-7">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-700 to-lime-500 text-white shadow-lg shadow-emerald-700/30 mb-4 animate-pulse-glow">
              <Sprout className="w-9 h-9" />
            </div>
            
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {t.appName}
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-emerald-400/90 font-medium max-w-md mx-auto leading-relaxed">
              {t.projectTitle}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 text-xs bg-red-950/80 border border-red-500/40 text-red-200 rounded-xl flex items-center gap-2">
                <span>⚠️</span>
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Farmer Name input */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                {t.farmerNameInput}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-500/80">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  placeholder={t.farmerNamePlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 bg-neutral-950/70 border border-neutral-700/80 rounded-xl text-neutral-100 placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            {/* Farmer ID & Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  {t.farmerId}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-500/80">
                    <UserCheck className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={farmerId}
                    onChange={(e) => setFarmerId(e.target.value)}
                    placeholder={t.farmerIdPlaceholder}
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-950/70 border border-neutral-700/80 rounded-xl text-neutral-100 placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all tabular-nums"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  {t.password}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-500/80">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t.passwordPlaceholder}
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-950/70 border border-neutral-700/80 rounded-xl text-neutral-100 placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Optional Location & Farm Area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  {t.farmerLocationOptional}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-500/80">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t.farmerLocationPlaceholder}
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-950/70 border border-neutral-700/80 rounded-xl text-neutral-100 placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-300 mb-1.5">
                  {t.farmAreaOptional}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-500/80">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={farmArea}
                    onChange={(e) => setFarmArea(e.target.value)}
                    placeholder={t.farmAreaPlaceholder}
                    className="w-full pl-10 pr-4 py-2.5 bg-neutral-950/70 border border-neutral-700/80 rounded-xl text-neutral-100 placeholder-neutral-500 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between text-xs text-neutral-400 pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-neutral-700 text-emerald-600 focus:ring-emerald-500 accent-emerald-600"
                />
                <span>{t.rememberMe}</span>
              </label>

              <span className="flex items-center gap-1 text-emerald-400/90 text-[11px]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Agro Node</span>
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-3 px-4 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 active:scale-[0.99] transition-all shadow-lg shadow-emerald-700/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>{t.loginButton}</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Open Login Helper Box */}
          <div className="mt-6 pt-5 border-t border-neutral-800/80 flex items-start gap-2.5 text-xs text-neutral-400">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-neutral-300">
                {t.demoAccountHint}
              </p>
              <p className="text-[11px] text-neutral-500 mt-0.5">
                {language === 'kn'
                  ? 'ಲಾಗಿನ್ ಆದ ನಂತರ ಕೃಷಿ ನಿಗಾ, ಎಲೆ ರೋಗ ಪತ್ತೆ, ಶಿಫಾರಸುಗಳು ಮತ್ತು ಎಐ ಧ್ವನಿ ಸಹಾಯಕ ಬಳಸಬಹುದು.'
                  : 'Instant access to live telemetry, AI disease scanning, trends, recommendations, and the bilingual AI voice assistant.'}
              </p>
            </div>
          </div>

        </div>

        {/* Footer badges */}
        <div className="mt-6 text-center text-xs text-neutral-500 flex items-center justify-center gap-4">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span>Smart Precision Farming</span>
          </span>
          <span>·</span>
          <span>IoT Sensors Calibrated</span>
          <span>·</span>
          <span>Deep Learning Vision</span>
        </div>
      </div>
    </div>
  );
};
