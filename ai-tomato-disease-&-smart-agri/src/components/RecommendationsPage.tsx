import React, { useState } from 'react';
import { Language, RecommendationCard, SensorData } from '../types';
import { translations } from '../data/translations';
import { initialRecommendations } from '../data/mockData';
import { 
  Lightbulb, 
  Droplets, 
  FlaskConical, 
  ShieldAlert, 
  CheckCircle2, 
  Circle, 
  Layers, 
  Sparkles, 
  Clock, 
  AlertCircle,
  HelpCircle,
  Sprout
} from 'lucide-react';

interface RecommendationsPageProps {
  language: Language;
  sensorData: SensorData;
}

export const RecommendationsPage: React.FC<RecommendationsPageProps> = ({
  language,
  sensorData
}) => {
  const t = translations[language];
  const [recommendations, setRecommendations] = useState<RecommendationCard[]>(initialRecommendations);

  const toggleStatus = (id: string) => {
    setRecommendations((prev) =>
      prev.map((rec) =>
        rec.id === id
          ? { ...rec, status: rec.status === 'completed' ? 'pending' : 'completed' }
          : rec
      )
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'irrigation':
        return <Droplets className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'soil':
        return <FlaskConical className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      case 'cropHealth':
        return <Sprout className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'diseaseMonitoring':
        return <ShieldAlert className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      case 'generalManagement':
        return <Layers className="w-5 h-5 text-teal-600 dark:text-teal-400" />;
      default:
        return <Lightbulb className="w-5 h-5 text-emerald-600" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return {
          label: t.priorityHigh,
          style: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300 border-red-300'
        };
      case 'medium':
        return {
          label: t.priorityMedium,
          style: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-300'
        };
      default:
        return {
          label: t.priorityNormal,
          style: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-300'
        };
    }
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
            {t.recommendationsTitle}
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-2xl">
            {t.recommendationsSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-neutral-500 dark:text-neutral-400 bg-white dark:bg-neutral-900 px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-xs self-start sm:self-auto">
          <span>Active Farm Node:</span>
          <span className="font-mono text-emerald-600 dark:text-emerald-400">Moisture {sensorData.soilMoisture}% · pH {sensorData.soilPh}</span>
        </div>
      </div>

      {/* Recommendations Cards List */}
      <div className="space-y-4">
        {recommendations.map((rec) => {
          const priorityInfo = getPriorityBadge(rec.priority);
          const isDone = rec.status === 'completed';

          return (
            <div
              key={rec.id}
              className={`rounded-2xl p-6 border transition-all shadow-sm ${
                isDone
                  ? 'bg-neutral-50/60 dark:bg-neutral-900/40 border-neutral-200/60 dark:border-neutral-800/60 opacity-80'
                  : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 hover:border-emerald-500/40 hover:shadow-md'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                
                {/* Left: Icon and Core Content */}
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700/60 shrink-0">
                    {getCategoryIcon(rec.category)}
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${priorityInfo.style}`}>
                        {priorityInfo.label}
                      </span>
                      {isDone && (
                        <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{t.completed}</span>
                        </span>
                      )}
                    </div>

                    <h2 className={`text-base font-bold text-neutral-900 dark:text-neutral-100 ${isDone ? 'line-through text-neutral-400' : ''}`}>
                      {language === 'kn' ? rec.titleKn : rec.titleEn}
                    </h2>

                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-3xl">
                      {language === 'kn' ? rec.descriptionKn : rec.descriptionEn}
                    </p>
                  </div>
                </div>

                {/* Right: Toggle Button */}
                <div className="self-end md:self-center shrink-0">
                  <button
                    onClick={() => toggleStatus(rec.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer transition-all ${
                      isDone
                        ? 'bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
                    }`}
                  >
                    {isDone ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{t.completed}</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-4 h-4 text-white/80" />
                        <span>{t.markCompleted}</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

      {/* Advisory footnote */}
      <div className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-xs text-neutral-500 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          Dynamic agronomic suggestions recalculate automatically whenever microclimate sensor metrics or leaf diagnostic results update.
        </span>
      </div>

    </div>
  );
};
