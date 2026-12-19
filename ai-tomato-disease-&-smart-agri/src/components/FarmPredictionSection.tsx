import React, { useState } from 'react';
import { Language, SensorData } from '../types';
import { translations } from '../data/translations';
import { 
  TrendingUp, 
  ShieldAlert, 
  CloudRain, 
  Thermometer, 
  Droplets, 
  Clock, 
  AlertTriangle, 
  Calendar, 
  CheckCircle2, 
  Sliders, 
  ArrowRight,
  Zap,
  Info
} from 'lucide-react';

interface FarmPredictionSectionProps {
  language: Language;
  sensorData: SensorData;
}

export const FarmPredictionSection: React.FC<FarmPredictionSectionProps> = ({
  language,
  sensorData
}) => {
  const t = translations[language];

  // Predictive scenario simulator states
  const [simTemp, setSimTemp] = useState<number>(sensorData.temperature);
  const [simHumidity, setSimHumidity] = useState<number>(sensorData.humidity);
  const [simRain, setSimRain] = useState<number>(sensorData.rainfall);

  // Compute calculated disease risk from current / simulated parameters
  // Tomato Blight index: highest when humidity > 70% and temp 22-30°C
  const calculateRisk = (temp: number, humidity: number, rain: number) => {
    let score = 0;
    // Humidity factor
    if (humidity > 80) score += 45;
    else if (humidity > 70) score += 35;
    else if (humidity > 60) score += 20;
    else score += 10;

    // Temperature factor (favorable fungal incubation 22 - 30°C)
    if (temp >= 24 && temp <= 30) score += 35;
    else if (temp >= 20 && temp <= 33) score += 25;
    else score += 10;

    // Rain splash factor
    if (rain > 20) score += 20;
    else if (rain > 5) score += 15;
    else score += 5;

    return Math.min(100, Math.max(10, score));
  };

  const riskScore = calculateRisk(simTemp, simHumidity, simRain);

  const getRiskDetails = (score: number) => {
    if (score >= 75) {
      return {
        level: language === 'kn' ? 'ಅತ್ಯಂತ ಹೆಚ್ಚಿನ ಅಪಾಯ (Severe Risk)' : 'Critical Spore Outbreak Risk',
        color: 'text-red-700 bg-red-50 dark:bg-red-950/60 border-red-300',
        badge: 'Critical',
        advice: language === 'kn' 
          ? 'ಮುಂದಿನ 24 ಗಂಟೆಗಳಲ್ಲಿ ರೋಗ ನಿರೋಧಕ ಶಿಲೀಂಧ್ರನಾಶಕ (ಮ್ಯಾಂಕೋಜೆಬ್ ಅಥವಾ ರಿಡೋಮಿಲ್) ಸಿಂಪಡಿಸುವುದು ಕಡ್ಡಾಯ.'
          : 'High probability of Early/Late Blight sporulation within 24-36h. Apply protective Mancozeb 75% WP spray immediately.',
        yieldImpact: '-18% to -25% potential loss if untreated'
      };
    }
    if (score >= 50) {
      return {
        level: language === 'kn' ? 'ಮಧ್ಯಮ ಅಪಾಯ (Watch Alert)' : 'Elevated Fungal Incubation Risk',
        color: 'text-amber-700 bg-amber-50 dark:bg-amber-950/60 border-amber-300',
        badge: 'Warning',
        advice: language === 'kn'
          ? 'ಆರ್ದ್ರತೆ ಹೆಚ್ಚಿರುವುದರಿಂದ ಎಲೆಗಳ ತೇವಾಂಶ ಕಡಿಮೆ ಮಾಡಲು ಹನಿ ನೀರಾವರಿ ನಿಯಂತ್ರಿಸಿ ಮತ್ತು ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ.'
          : 'Foliar moisture favors fungal spores. Ensure canopy aeration, postpone sprinkler use, and scout rows 1-4 twice daily.',
        yieldImpact: '-5% to -10% potential stress'
      };
    }
    return {
      level: language === 'kn' ? 'ಕಡಿಮೆ ಅಪಾಯ (ಸುರಕ್ಷಿತ ಸ್ಥಿತಿ)' : 'Nominal Safe Condition',
      color: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300',
      badge: 'Safe',
      advice: language === 'kn'
        ? 'ವಾತಾವರಣವು ಬೆಳೆಗೆ ಅನುಕೂಲಕರವಾಗಿದೆ. ಸಾಮಾನ್ಯ ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ ಮುಂದುವರಿಸಿ.'
        : 'Microclimate parameters are balanced. Maintain routine biological soil enrichment and scheduled fertigation.',
      yieldImpact: 'Nominal 100% harvest potential'
    };
  };

  const riskDetails = getRiskDetails(riskScore);

  // 7-Day Day-by-Day Forecast Predictions
  const forecastDays = [
    { day: "Today", temp: `${simTemp}°C`, hum: `${simHumidity}%`, rain: `${simRain}mm`, risk: riskDetails.badge },
    { day: "Tomorrow", temp: "27°C", hum: "70%", rain: "2mm", risk: "Warning" },
    { day: "+2 Days", temp: "26°C", hum: "65%", rain: "0mm", risk: "Safe" },
    { day: "+3 Days", temp: "29°C", hum: "62%", rain: "0mm", risk: "Safe" },
    { day: "+4 Days", temp: "30°C", hum: "58%", rain: "0mm", risk: "Safe" },
    { day: "+5 Days", temp: "28°C", hum: "64%", rain: "5mm", risk: "Safe" },
    { day: "+6 Days", temp: "27°C", hum: "73%", rain: "8mm", risk: "Warning" }
  ];

  return (
    <section className="bg-white dark:bg-neutral-900 rounded-2xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-6">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-800 gap-3">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-emerald-600 text-white shadow-xs">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
                {language === 'kn' ? 'ಕೃಷಿ ಭವಿಷ್ಯವಾಣಿ & ರೋಗ ಅಪಾಯದ ಮುನ್ಸೂಚನೆ' : 'Farm Health Prediction & Disease Risk Forecaster'}
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                {language === 'kn'
                  ? 'ಸೆನ್ಸರ್ ಅಂಕಿ-ಅಂಶಗಳನ್ನು ಆಧರಿಸಿ ಮುಂದಿನ 7 ದಿನಗಳ ರೋಗ ಅಪಾಯ ಮತ್ತು ಬೆಳೆ ಆರೋಗ್ಯ ಮುನ್ಸೂಚನೆ'
                  : 'Automated 7-day predictive microclimate modeling & early foliar disease warning engine'}
              </p>
            </div>
          </div>
        </div>

        <span className="self-start sm:self-auto px-3 py-1 rounded-lg text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300">
          Predictive AI Model: Calibrated
        </span>
      </div>

      {/* Main Prediction Scoreboard */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Card 1: 48-Hour Disease Outbreak Probability */}
        <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                {language === 'kn' ? '48 ಗಂಟೆ ರೋಗ ಹರಡುವ ಸಾಧ್ಯತೆ' : '48h Fungal Outbreak Risk'}
              </span>
              <ShieldAlert className="w-4 h-4 text-neutral-400" />
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-neutral-900 dark:text-neutral-50 tabular-nums">
                {riskScore}%
              </span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-md border ${riskDetails.color}`}>
                {riskDetails.badge}
              </span>
            </div>

            {/* Risk Gauge Bar */}
            <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden mt-3">
              <div 
                className={`h-full transition-all duration-700 rounded-full ${
                  riskScore > 70 ? 'bg-red-500' : riskScore > 45 ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${riskScore}%` }}
              />
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-neutral-200/60 dark:border-neutral-700/60 text-xs text-neutral-500">
            <span>Primary Threat: </span>
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">
              {riskScore > 50 ? 'Early Blight & Mold' : 'None detected'}
            </span>
          </div>
        </div>

        {/* Card 2: Projected Harvest & Yield Potential */}
        <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                {language === 'kn' ? 'ಅಂದಾಜು ಇಳುವರಿ ಸೂಚ್ಯಂಕ' : 'Projected Harvest Yield'}
              </span>
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>

            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 tabular-nums">
                24.8
              </span>
              <span className="text-xs font-semibold text-neutral-500">
                {language === 'kn' ? 'ಟನ್/ಎಕರೆ' : 'Tons/Acre'}
              </span>
            </div>

            <div className="mt-2 text-xs text-neutral-600 dark:text-neutral-300">
              <span className="font-medium text-emerald-600 dark:text-emerald-400">92% Baseline Yield.</span>
              <span className="block text-[11px] text-neutral-400 mt-0.5">
                {riskDetails.yieldImpact}
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-neutral-200/60 dark:border-neutral-700/60 text-xs text-neutral-500 flex justify-between">
            <span>Flowering Phase</span>
            <span className="font-semibold text-emerald-600">Day 52 / 110</span>
          </div>
        </div>

        {/* Card 3: Actionable Timeline & Sprayer Window */}
        <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-700 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                {language === 'kn' ? 'ಶಿಫಾರಸು ಮಾಡಿದ ಸಿಂಪಡಣೆ ಸಮಯ' : 'Optimal Spraying Window'}
              </span>
              <Clock className="w-4 h-4 text-neutral-400" />
            </div>

            <div className="mt-3">
              <span className="text-lg font-bold text-neutral-900 dark:text-neutral-100 block">
                Tomorrow: 06:00 – 08:30 AM
              </span>
              <span className="text-xs text-neutral-500 block mt-1">
                Low wind speed (&lt;5 km/h), zero rain probability, minimal evaporation.
              </span>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-neutral-200/60 dark:border-neutral-700/60 text-xs text-emerald-600 font-semibold flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>Target: Mancozeb 75% WP @ 2.5g/L</span>
          </div>
        </div>

      </div>

      {/* Immediate Early Warning Advisory Box */}
      <div className={`p-4 rounded-xl border text-xs leading-relaxed flex items-start gap-3 ${riskDetails.color}`}>
        <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold uppercase tracking-wider block">
            {riskDetails.level}
          </span>
          <p>{riskDetails.advice}</p>
        </div>
      </div>

      {/* 7-Day Day-by-Day Forecast Strip */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wide block">
          {language === 'kn' ? '7 ದಿನಗಳ ಮೈಕ್ರೋ-ಕ್ಲೈಮೇಟ್ ಭವಿಷ್ಯವಾಣಿ ಪಟ್ಟಿ' : '7-Day Predictive Microclimate Table'}
        </span>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {forecastDays.map((item, idx) => (
            <div 
              key={idx}
              className={`p-3 rounded-xl border text-center text-xs transition-all ${
                idx === 0 
                  ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-400/60 shadow-xs' 
                  : 'bg-white dark:bg-neutral-800/40 border-neutral-200 dark:border-neutral-800'
              }`}
            >
              <span className="font-bold text-neutral-900 dark:text-neutral-100 block">
                {item.day}
              </span>
              <span className="text-[11px] text-neutral-500 block mt-1 font-mono">
                {item.temp}
              </span>
              <span className="text-[10px] text-teal-600 dark:text-teal-400 block font-mono">
                💧 {item.hum}
              </span>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 block font-mono">
                🌧️ {item.rain}
              </span>
              <span className={`inline-block mt-2 px-1.5 py-0.5 text-[9px] font-bold rounded ${
                item.risk === 'Critical' ? 'bg-red-100 text-red-700' :
                item.risk === 'Warning' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
              }`}>
                {item.risk}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Microclimate Forecaster What-If Simulator */}
      <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200 dark:border-neutral-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
              {language === 'kn' ? 'ಪರಿಸರ ಬದಲಾವಣೆಯ ಭವಿಷ್ಯ ಸಿಮ್ಯುಲೇಟರ್' : 'What-If Environmental Scenario Simulator'}
            </h3>
          </div>
          <span className="text-xs text-neutral-400">
            Adjust sliders to simulate future farm conditions
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          
          {/* Slider 1: Temperature */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-neutral-600 dark:text-neutral-300">Simulate Temp:</span>
              <span className="font-mono text-emerald-600 tabular-nums">{simTemp}°C</span>
            </div>
            <input
              type="range"
              min={15}
              max={40}
              value={simTemp}
              onChange={(e) => setSimTemp(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-400">
              <span>15°C (Cool)</span>
              <span>28°C (Ideal)</span>
              <span>40°C (Heat)</span>
            </div>
          </div>

          {/* Slider 2: Humidity */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-neutral-600 dark:text-neutral-300">Simulate Air Humidity:</span>
              <span className="font-mono text-teal-600 tabular-nums">{simHumidity}%</span>
            </div>
            <input
              type="range"
              min={30}
              max={95}
              value={simHumidity}
              onChange={(e) => setSimHumidity(Number(e.target.value))}
              className="w-full accent-teal-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-400">
              <span>30% (Dry)</span>
              <span>65% (Balanced)</span>
              <span>95% (High Spore)</span>
            </div>
          </div>

          {/* Slider 3: Rainfall */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-neutral-600 dark:text-neutral-300">Simulate Rainfall:</span>
              <span className="font-mono text-blue-600 tabular-nums">{simRain} mm</span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              value={simRain}
              onChange={(e) => setSimRain(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-neutral-400">
              <span>0 mm (Clear)</span>
              <span>12 mm (Moderate)</span>
              <span>50 mm (Heavy)</span>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
