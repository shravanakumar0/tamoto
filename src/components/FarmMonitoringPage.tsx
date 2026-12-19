import React from 'react';
import { Language, SensorData } from '../types';
import { translations } from '../data/translations';
import { FarmPredictionSection } from './FarmPredictionSection';
import { 
  Droplets, 
  Thermometer, 
  Wind, 
  FlaskConical, 
  CloudRain, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  RotateCcw, 
  Zap, 
  SlidersHorizontal,
  Info
} from 'lucide-react';

interface FarmMonitoringPageProps {
  language: Language;
  sensorData: SensorData;
  setSensorData: React.Dispatch<React.SetStateAction<SensorData>>;
}

export const FarmMonitoringPage: React.FC<FarmMonitoringPageProps> = ({
  language,
  sensorData,
  setSensorData
}) => {
  const t = translations[language];

  // Helper functions for thresholds
  const getMoistureBadge = (val: number) => {
    if (val < 45) return { status: 'Warning', label: language === 'kn' ? 'ಕಡಿಮೆ ತೇವಾಂಶ (ಒಣ)' : 'Low Moisture (Dry)', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 border-amber-300' };
    if (val > 80) return { status: 'Attention', label: language === 'kn' ? 'ಅತಿಯಾದ ತೇವಾಂಶ' : 'Excess Water', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40 border-blue-300' };
    return { status: 'Optimal', label: language === 'kn' ? 'ಉತ್ತಮ (ಸೂಕ್ತ)' : 'Optimal Level', color: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300' };
  };

  const getTempBadge = (val: number) => {
    if (val > 34) return { status: 'Warning', label: language === 'kn' ? 'ಅಧಿಕ ತಾಪಮಾನ' : 'High Heat Stress', color: 'text-red-600 bg-red-50 dark:bg-red-950/40 border-red-300' };
    if (val < 16) return { status: 'Warning', label: language === 'kn' ? 'ಕಡಿಮೆ ತಾಪಮಾನ' : 'Cold Stress', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/40 border-blue-300' };
    return { status: 'Optimal', label: language === 'kn' ? 'ಅನುಕೂಲಕರ' : 'Ideal Temperature', color: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300' };
  };

  const getHumidityBadge = (val: number) => {
    if (val > 70) return { status: 'Warning', label: language === 'kn' ? 'ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆ (ಶಿಲೀಂಧ್ರ ಅಪಾಯ)' : 'High (Fungal Spore Risk)', color: 'text-amber-700 bg-amber-50 dark:bg-amber-950/40 border-amber-300' };
    if (val < 40) return { status: 'Attention', label: language === 'kn' ? 'ಶುಷ್ಕ ವಾತಾವರಣ' : 'Dry Atmosphere', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 border-amber-300' };
    return { status: 'Optimal', label: language === 'kn' ? 'ಉತ್ತಮ' : 'Optimal', color: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300' };
  };

  const getPhBadge = (val: number) => {
    if (val < 6.0) return { status: 'Warning', label: language === 'kn' ? 'ಆಮ್ಲೀಯ ಮಣ್ಣು' : 'Acidic (Needs Lime)', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 border-amber-300' };
    if (val > 7.5) return { status: 'Warning', label: language === 'kn' ? 'ಕ್ಷಾರೀಯ ಮಣ್ಣು' : 'Alkaline (Needs Gypsum)', color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/40 border-amber-300' };
    return { status: 'Optimal', label: language === 'kn' ? 'ಸಮತೋಲಿತ ಪಿ.ಎಚ್' : 'Balanced Ideal pH', color: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300' };
  };

  const getRainBadge = (val: number) => {
    if (val > 25) return { status: 'Warning', label: language === 'kn' ? 'ಭಾರಿ ಮಳೆ' : 'Heavy Downpour', color: 'text-blue-700 bg-blue-50 dark:bg-blue-950/40 border-blue-300' };
    if (val === 0) return { status: 'Optimal', label: language === 'kn' ? 'ಶುಷ್ಕ ವಾತಾವರಣ' : 'No Rain', color: 'text-neutral-600 bg-neutral-100 dark:bg-neutral-800 border-neutral-300' };
    return { status: 'Optimal', label: language === 'kn' ? 'ಸಾಧಾರಣ ಮಳೆ' : 'Moderate Rainfall', color: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300' };
  };

  const moistureInfo = getMoistureBadge(sensorData.soilMoisture);
  const tempInfo = getTempBadge(sensorData.temperature);
  const humidityInfo = getHumidityBadge(sensorData.humidity);
  const phInfo = getPhBadge(sensorData.soilPh);
  const rainInfo = getRainBadge(sensorData.rainfall);

  // Simulation presets
  const handleSimulate = (scenario: 'baseline' | 'heatwave' | 'rain' | 'acidic') => {
    if (scenario === 'baseline') {
      setSensorData({
        soilMoisture: 62,
        temperature: 28,
        humidity: 72,
        soilPh: 6.5,
        rainfall: 12,
        timestamp: "Live: Calibrated",
        moistureStatus: 'Optimal',
        temperatureStatus: 'Optimal',
        humidityStatus: 'High',
        phStatus: 'Ideal',
        rainfallStatus: 'Adequate'
      });
    } else if (scenario === 'heatwave') {
      setSensorData({
        soilMoisture: 38,
        temperature: 36,
        humidity: 34,
        soilPh: 6.6,
        rainfall: 0,
        timestamp: "Live: Heatwave Triggered",
        moistureStatus: 'Low',
        temperatureStatus: 'High',
        humidityStatus: 'Low',
        phStatus: 'Ideal',
        rainfallStatus: 'Dry'
      });
    } else if (scenario === 'rain') {
      setSensorData({
        soilMoisture: 88,
        temperature: 23,
        humidity: 91,
        soilPh: 6.3,
        rainfall: 45,
        timestamp: "Live: Downpour Triggered",
        moistureStatus: 'Excess',
        temperatureStatus: 'Optimal',
        humidityStatus: 'High',
        phStatus: 'Ideal',
        rainfallStatus: 'Heavy'
      });
    } else if (scenario === 'acidic') {
      setSensorData({
        soilMoisture: 58,
        temperature: 27,
        humidity: 68,
        soilPh: 5.4,
        rainfall: 6,
        timestamp: "Live: Acidic Shift",
        moistureStatus: 'Optimal',
        temperatureStatus: 'Optimal',
        humidityStatus: 'Optimal',
        phStatus: 'Acidic',
        rainfallStatus: 'Adequate'
      });
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
            {t.monitoringTitle}
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-2xl">
            {t.monitoringSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300 tabular-nums">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{sensorData.timestamp}</span>
          </span>
        </div>
      </div>

      {/* Five Monitoring Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
        
        {/* Card 1: Soil Moisture */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                <Droplets className="w-5 h-5" />
              </div>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${moistureInfo.color}`}>
                {moistureInfo.label}
              </span>
            </div>

            <div className="mt-4">
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 block">
                {t.soilMoisture}
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tabular-nums">
                  {sensorData.soilMoisture}
                </span>
                <span className="text-sm font-semibold text-neutral-500">{t.unitsPercent}</span>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div className="mt-4 space-y-1.5">
              <div className="w-full h-2 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-700 rounded-full"
                  style={{ width: `${Math.min(sensorData.soilMoisture, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span>0% Dry</span>
                <span>Ideal 55-70%</span>
                <span>100% Wet</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
            <span>Root Depth: 20cm</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Optimal Uptake</span>
          </div>
        </div>

        {/* Card 2: Temperature */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                <Thermometer className="w-5 h-5" />
              </div>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${tempInfo.color}`}>
                {tempInfo.label}
              </span>
            </div>

            <div className="mt-4">
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 block">
                {t.temperature}
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tabular-nums">
                  {sensorData.temperature}
                </span>
                <span className="text-sm font-semibold text-neutral-500">{t.unitsCelsius}</span>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div className="mt-4 space-y-1.5">
              <div className="w-full h-2 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-amber-500 transition-all duration-700 rounded-full"
                  style={{ width: `${Math.min((sensorData.temperature / 45) * 100, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span>10°C</span>
                <span>Ideal 22-29°C</span>
                <span>45°C</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
            <span>Canopy Ambient</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Vegetative Nominal</span>
          </div>
        </div>

        {/* Card 3: Humidity */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400">
                <Wind className="w-5 h-5" />
              </div>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${humidityInfo.color}`}>
                {humidityInfo.label}
              </span>
            </div>

            <div className="mt-4">
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 block">
                {t.humidity}
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tabular-nums">
                  {sensorData.humidity}
                </span>
                <span className="text-sm font-semibold text-neutral-500">{t.unitsPercent}</span>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div className="mt-4 space-y-1.5">
              <div className="w-full h-2 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-teal-500 to-amber-500 transition-all duration-700 rounded-full"
                  style={{ width: `${Math.min(sensorData.humidity, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span>20% Low</span>
                <span>Ideal 50-65%</span>
                <span>100% Saturated</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
            <span>Dew Point: 22.4°C</span>
            <span className="text-amber-600 dark:text-amber-400 font-medium">Watch Spores</span>
          </div>
        </div>

        {/* Card 4: Soil pH */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
                <FlaskConical className="w-5 h-5" />
              </div>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${phInfo.color}`}>
                {phInfo.label}
              </span>
            </div>

            <div className="mt-4">
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 block">
                {t.soilPh}
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tabular-nums">
                  {sensorData.soilPh}
                </span>
                <span className="text-sm font-semibold text-neutral-500">{t.unitsPh}</span>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div className="mt-4 space-y-1.5">
              <div className="w-full h-2 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 via-emerald-500 to-indigo-500 transition-all duration-700 rounded-full"
                  style={{ width: `${Math.min((sensorData.soilPh / 10) * 100, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span>4.0 Acid</span>
                <span>Ideal 6.0-6.8</span>
                <span>9.0 Alk</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
            <span>Electrode Probe #2</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-medium">Nutrient Rich</span>
          </div>
        </div>

        {/* Card 5: Rainfall */}
        <div className="bg-white dark:bg-neutral-900 rounded-2xl p-5 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
                <CloudRain className="w-5 h-5" />
              </div>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${rainInfo.color}`}>
                {rainInfo.label}
              </span>
            </div>

            <div className="mt-4">
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 block">
                {t.rainfall}
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tabular-nums">
                  {sensorData.rainfall}
                </span>
                <span className="text-sm font-semibold text-neutral-500">{t.unitsMm}</span>
              </div>
            </div>

            {/* Animated Progress Bar */}
            <div className="mt-4 space-y-1.5">
              <div className="w-full h-2 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-400 to-indigo-600 transition-all duration-700 rounded-full"
                  style={{ width: `${Math.min((sensorData.rainfall / 50) * 100, 100)}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] text-neutral-400 font-mono">
                <span>0 mm</span>
                <span>24h Accumulation</span>
                <span>50+ mm</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
            <span>Tipping Bucket Gauge</span>
            <span className="text-blue-600 dark:text-blue-400 font-medium">Thursday Peak</span>
          </div>
        </div>

      </div>

      {/* Interactive Microclimate Simulator Bar */}
      <section className="bg-neutral-50 dark:bg-neutral-900/60 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 space-y-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
            {t.sensorSimulationTitle}
          </h2>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          {t.sensorSimulationDesc}
        </p>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            onClick={() => handleSimulate('baseline')}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-white dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-emerald-600" />
            <span>{t.resetSensors} (Moisture 62%, 28°C)</span>
          </button>

          <button
            onClick={() => handleSimulate('heatwave')}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-800 dark:text-amber-300 shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>{t.simulateHeatwave} (36°C, Moisture 38%)</span>
          </button>

          <button
            onClick={() => handleSimulate('rain')}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-800 dark:text-blue-300 shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <CloudRain className="w-3.5 h-3.5 text-blue-500" />
            <span>{t.simulateRainfall} (45mm Rain, Humidity 91%)</span>
          </button>

          <button
            onClick={() => handleSimulate('acidic')}
            className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-800 dark:text-purple-300 shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <FlaskConical className="w-3.5 h-3.5 text-purple-500" />
            <span>{t.simulateAcidicSoil} (pH 5.4)</span>
          </button>
        </div>
      </section>

      {/* Environmental Disease Risk Forecaster & Farm Prediction */}
      <FarmPredictionSection language={language} sensorData={sensorData} />

      {/* Agronomic Sensor Guidance Table */}
      <section className="bg-white dark:bg-neutral-900 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm overflow-hidden">
        <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Tomato Physiological Growth Thresholds
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-neutral-600 dark:text-neutral-300">
            <thead className="text-[11px] uppercase tracking-wider text-neutral-400 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/40">
              <tr>
                <th className="py-2.5 px-4 font-semibold">Parameter</th>
                <th className="py-2.5 px-4 font-semibold">Current Value</th>
                <th className="py-2.5 px-4 font-semibold">Agronomic Safe Range</th>
                <th className="py-2.5 px-4 font-semibold">Impact on Tomato Foliage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
              <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30">
                <td className="py-3 px-4 font-semibold text-neutral-900 dark:text-neutral-100">{t.soilMoisture}</td>
                <td className="py-3 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{sensorData.soilMoisture}%</td>
                <td className="py-3 px-4 font-mono tabular-nums">55% – 70%</td>
                <td className="py-3 px-4">Prevents blossom end rot caused by calcium transport stoppage.</td>
              </tr>
              <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30">
                <td className="py-3 px-4 font-semibold text-neutral-900 dark:text-neutral-100">{t.temperature}</td>
                <td className="py-3 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{sensorData.temperature}°C</td>
                <td className="py-3 px-4 font-mono tabular-nums">21°C – 29°C (Day)</td>
                <td className="py-3 px-4">Optimal pollen viability and flower retention. Above 32°C leads to flower abortion.</td>
              </tr>
              <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30">
                <td className="py-3 px-4 font-semibold text-neutral-900 dark:text-neutral-100">{t.humidity}</td>
                <td className="py-3 px-4 font-mono font-bold text-amber-600 dark:text-amber-400 tabular-nums">{sensorData.humidity}%</td>
                <td className="py-3 px-4 font-mono tabular-nums">50% – 65%</td>
                <td className="py-3 px-4">Values &gt; 70% drastically heighten Alternaria (Early Blight) spore germination.</td>
              </tr>
              <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30">
                <td className="py-3 px-4 font-semibold text-neutral-900 dark:text-neutral-100">{t.soilPh}</td>
                <td className="py-3 px-4 font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{sensorData.soilPh}</td>
                <td className="py-3 px-4 font-mono tabular-nums">6.0 – 6.8</td>
                <td className="py-3 px-4">Maximizes phosphorus and nitrogen bioavailability without micronutrient lockout.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
};
