import React from 'react';
import { Page, Language, FarmerProfile, SensorData, HistoryItem } from '../types';
import { translations } from '../data/translations';
import { FarmerAIAssistant } from './FarmerAIAssistant';
import { 
  Sprout, 
  Activity, 
  Scan, 
  MapPin, 
  Calendar, 
  ShieldAlert, 
  ArrowRight, 
  Layers, 
  TrendingUp, 
  CheckCircle2, 
  Droplets, 
  Thermometer, 
  Wind, 
  FlaskConical, 
  CloudRain,
  Sparkles,
  Phone
} from 'lucide-react';

interface HomePageProps {
  setCurrentPage: (page: Page) => void;
  language: Language;
  farmer: FarmerProfile;
  sensorData: SensorData;
  latestScan?: HistoryItem;
}

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentPage,
  language,
  farmer,
  sensorData,
  latestScan
}) => {
  const t = translations[language];

  const objectives = [
    {
      num: "01",
      title: t.objective1Title,
      desc: t.objective1Desc,
      icon: <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      tag: "IoT Telemetry",
      route: 'monitoring' as Page
    },
    {
      num: "02",
      title: t.objective2Title,
      desc: t.objective2Desc,
      icon: <Scan className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      tag: "Computer Vision",
      route: 'disease' as Page
    },
    {
      num: "03",
      title: t.objective3Title,
      desc: t.objective3Desc,
      icon: <ShieldAlert className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      tag: "Prophylactic Advice",
      route: 'recommendations' as Page
    },
    {
      num: "04",
      title: t.objective4Title,
      desc: t.objective4Desc,
      icon: <TrendingUp className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      tag: "Unified Analytics",
      route: 'trends' as Page
    }
  ];

  return (
    <div className="space-y-8 pb-12">
      
      {/* Hero Welcome Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-900 via-emerald-800 to-slate-900 text-white p-6 sm:p-10 shadow-lg border border-emerald-700/30">
        {/* Subtle decorative vector backdrop */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#a7f3d0_1px,transparent_1px)] [background-size:20px_20px]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-lime-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5 text-lime-300" />
              <span>{t.welcomeBack}, {language === 'kn' ? farmer.nameKn : farmer.nameEn}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
              {t.projectTitle}
            </h1>

            <p className="text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
              {t.projectSubtitle}
            </p>

            {/* Quick Action CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setCurrentPage('monitoring')}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-lime-400 hover:bg-lime-300 text-neutral-900 shadow-md transition-all flex items-center gap-2 cursor-pointer hover:shadow-lime-400/20 active:scale-95"
              >
                <Activity className="w-4 h-4 text-emerald-900" />
                <span>{t.startMonitoringBtn}</span>
              </button>

              <button
                onClick={() => setCurrentPage('disease')}
                className="px-5 py-2.5 rounded-xl font-semibold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm transition-all flex items-center gap-2 cursor-pointer active:scale-95"
              >
                <Scan className="w-4 h-4 text-emerald-300" />
                <span>{t.detectDiseaseBtn}</span>
                <ArrowRight className="w-4 h-4 text-emerald-300" />
              </button>
            </div>
          </div>

          {/* Micro Telemetry Widget on Hero */}
          <div className="lg:col-span-4 bg-neutral-950/40 backdrop-blur-md rounded-xl p-5 border border-emerald-500/20">
            <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs font-semibold text-emerald-300">
              <span>{t.quickStatsTitle}</span>
              <span className="flex items-center gap-1.5 text-lime-400">
                <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
                <span>Live Feed</span>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3">
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-[11px] text-emerald-200/80 block">{t.soilMoisture}</span>
                <span className="text-lg font-bold text-white tabular-nums">{sensorData.soilMoisture}%</span>
                <span className="text-[10px] text-lime-300 block">{t.statusGood}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-[11px] text-emerald-200/80 block">{t.temperature}</span>
                <span className="text-lg font-bold text-white tabular-nums">{sensorData.temperature}°C</span>
                <span className="text-[10px] text-lime-300 block">{t.statusGood}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-[11px] text-emerald-200/80 block">{t.humidity}</span>
                <span className="text-lg font-bold text-white tabular-nums">{sensorData.humidity}%</span>
                <span className="text-[10px] text-amber-300 block">{t.statusWarning}</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white/5 border border-white/5">
                <span className="text-[11px] text-emerald-200/80 block">{t.soilPh}</span>
                <span className="text-lg font-bold text-white tabular-nums">{sensorData.soilPh}</span>
                <span className="text-[10px] text-lime-300 block">pH (Ideal)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Farmer Information Card */}
      <section className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm transition-colors">
        <div className="flex flex-col md:flex-row md:items-center justify-between pb-5 border-b border-neutral-100 dark:border-neutral-800 gap-4">
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
              {t.farmerDetails}
            </span>
            <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-50 mt-0.5">
              {language === 'kn' ? farmer.nameKn : farmer.nameEn}
            </h2>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>{language === 'kn' ? farmer.locationKn : farmer.locationEn}</span>
              </span>
              <span>·</span>
              <span className="tabular-nums font-mono">ID: {farmer.id}</span>
              {farmer.phone && (
                <>
                  <span>·</span>
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-neutral-400" />
                    <span>{farmer.phone}</span>
                  </span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Active IoT Farm Gateway</span>
            </span>
          </div>
        </div>

        {/* 4 Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5">
          <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
            <span className="text-xs text-neutral-500 dark:text-neutral-400 block">{t.crop}</span>
            <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-1 block">
              {language === 'kn' ? farmer.cropKn : farmer.cropEn}
            </span>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 block mt-0.5">
              {language === 'kn' ? farmer.varietyKn : farmer.varietyEn}
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
            <span className="text-xs text-neutral-500 dark:text-neutral-400 block">{t.farmArea}</span>
            <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-1 block tabular-nums">
              {language === 'kn' ? farmer.farmAreaKn : farmer.farmAreaEn}
            </span>
            <span className="text-[11px] text-neutral-500 block mt-0.5">Drip Trellis System</span>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
            <span className="text-xs text-neutral-500 dark:text-neutral-400 block">{t.soilType}</span>
            <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-1 block">
              {language === 'kn' ? farmer.soilTypeKn : farmer.soilTypeEn}
            </span>
            <span className="text-[11px] text-neutral-500 block mt-0.5">High Organic Carbon</span>
          </div>

          <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
            <span className="text-xs text-neutral-500 dark:text-neutral-400 block">{t.lastSynced}</span>
            <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mt-1 block tabular-nums">
              {sensorData.timestamp}
            </span>
            <span className="text-[11px] text-neutral-500 block mt-0.5">5 In-Field Transducers</span>
          </div>
        </div>
      </section>

      {/* Short Project Overview & Explanation */}
      <section className="bg-gradient-to-r from-emerald-500/10 via-teal-500/5 to-transparent border border-emerald-500/20 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <Sprout className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              {t.projectOverviewTitle}
            </h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
              {t.projectOverviewDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Four Objective Cards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 tracking-tight">
            {t.objectivesTitle}
          </h2>
          <span className="text-xs text-neutral-500 dark:text-neutral-400">
            4 Core Strategic Pillars
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {objectives.map((obj) => (
            <div
              key={obj.num}
              onClick={() => setCurrentPage(obj.route)}
              className="group bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:border-emerald-500/40 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center">
                    {obj.icon}
                  </div>
                  <span className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                    {obj.num}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {obj.title}
                </h3>

                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 leading-relaxed">
                  {obj.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs text-neutral-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors font-medium">
                <span>{obj.tag}</span>
                <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Farm Monitoring Quick Link */}
        <div 
          onClick={() => setCurrentPage('monitoring')}
          className="bg-gradient-to-br from-emerald-50 to-teal-50/50 dark:from-neutral-900 dark:to-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-2xl p-6 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-emerald-600 text-white shadow-sm">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {t.navMonitoring}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  5 Microclimate Parameters: Moisture, Temp, Humidity, pH, Rain
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 mt-4">
            <span>{t.startMonitoringBtn}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card 2: Tomato Leaf Disease Detection Quick Link */}
        <div 
          onClick={() => setCurrentPage('disease')}
          className="bg-gradient-to-br from-lime-50 to-emerald-50/50 dark:from-neutral-900 dark:to-lime-950/20 border border-lime-200 dark:border-lime-900/40 rounded-2xl p-6 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-lime-600 text-white shadow-sm">
                <Scan className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-lime-600 dark:group-hover:text-lime-400 transition-colors">
                  {t.navDisease}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  AI Computer Vision with Spot & Lesion Segmentation
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-lime-700 dark:text-lime-300 mt-4">
            <span>{t.detectDiseaseBtn}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Card 3: Farm Prediction & Risk Forecaster Quick Link */}
        <div 
          onClick={() => setCurrentPage('monitoring')}
          className="bg-gradient-to-br from-teal-50 to-blue-50/50 dark:from-neutral-900 dark:to-teal-950/20 border border-teal-200 dark:border-teal-900/40 rounded-2xl p-6 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-teal-600 text-white shadow-sm">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                  {language === 'kn' ? 'ಬೆಳೆ & ರೋಗ ಮುನ್ಸೂಚನೆ' : 'Farm Prediction & Forecaster'}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  7-Day Microclimate Risk & 24.8 Ton/Acre Yield Modeling
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-teal-700 dark:text-teal-300 mt-4">
            <span>{language === 'kn' ? 'ಮುನ್ಸೂಚನೆ ವೀಕ್ಷಿಸಿ' : 'View Risk Forecast'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </section>

      {/* Bilingual English & Kannada AI Voice Assistant */}
      <FarmerAIAssistant
        language={language}
        farmer={farmer}
        sensorData={sensorData}
        latestScan={latestScan}
      />

    </div>
  );
};
