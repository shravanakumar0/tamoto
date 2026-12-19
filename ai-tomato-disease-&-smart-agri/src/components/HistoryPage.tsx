import React, { useState } from 'react';
import { Language, HistoryItem, SeverityLevel } from '../types';
import { translations } from '../data/translations';
import { TomatoLeafArt } from './TomatoLeafArt';
import { 
  Search, 
  Filter, 
  Calendar, 
  Trash2, 
  FileText, 
  ChevronRight, 
  X, 
  AlertTriangle, 
  CheckCircle2,
  Download
} from 'lucide-react';

interface HistoryPageProps {
  language: Language;
  historyList: HistoryItem[];
  onClearHistory: () => void;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  language,
  historyList,
  onClearHistory
}) => {
  const t = translations[language];

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSeverity, setSelectedSeverity] = useState<string>('all');
  const [activeModalItem, setActiveModalItem] = useState<HistoryItem | null>(null);

  // Filter items
  const filteredItems = historyList.filter((item) => {
    const matchesSearch = 
      item.diseaseEn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.diseaseKn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.pathogen.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity = 
      selectedSeverity === 'all' || item.severity === selectedSeverity;

    return matchesSearch && matchesSeverity;
  });

  const getSeverityBadge = (severity: SeverityLevel) => {
    switch (severity) {
      case 'Healthy':
        return 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300';
      case 'Low':
        return 'text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 border-blue-300';
      case 'Moderate':
        return 'text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 border-amber-300';
      case 'Severe':
        return 'text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 border-red-300';
      default:
        return 'text-neutral-700 bg-neutral-100 border-neutral-300';
    }
  };

  return (
    <div className="space-y-6 pb-16">
      
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
            {t.historyTitle}
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-2xl">
            {t.historySubtitle}
          </p>
        </div>

        {historyList.length > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 border border-red-200 dark:border-red-900/40 rounded-xl transition-colors self-start sm:self-auto cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.clearHistory}</span>
          </button>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-neutral-900 p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Search input */}
        <div className="relative w-full md:w-80">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-neutral-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-9 pr-3 py-2 text-xs bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* Severity Segmented Filter */}
        <div className="flex items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          <span className="text-xs text-neutral-400 shrink-0 mr-1 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.filterBySeverity}:</span>
          </span>

          {['all', 'Healthy', 'Low', 'Moderate', 'Severe'].map((sev) => (
            <button
              key={sev}
              onClick={() => setSelectedSeverity(sev)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                selectedSeverity === sev
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              {sev === 'all' ? t.allSeverities : sev}
            </button>
          ))}
        </div>

      </div>

      {/* History Data Table */}
      <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm overflow-hidden">
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 px-4">
            <FileText className="w-12 h-12 text-neutral-300 dark:text-neutral-700 mx-auto mb-3" />
            <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
              {t.noHistory}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-50 dark:bg-neutral-800/50 text-[11px] uppercase tracking-wider text-neutral-400 border-b border-neutral-100 dark:border-neutral-800">
                <tr>
                  <th className="py-3 px-4 font-semibold">{t.dateCol}</th>
                  <th className="py-3 px-4 font-semibold">{t.leafCol}</th>
                  <th className="py-3 px-4 font-semibold">{t.diseaseCol}</th>
                  <th className="py-3 px-4 font-semibold">{t.confidenceCol}</th>
                  <th className="py-3 px-4 font-semibold">{t.severityCol}</th>
                  <th className="py-3 px-4 font-semibold">{t.healthCol}</th>
                  <th className="py-3 px-4 font-semibold text-right">{t.actionCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {filteredItems.map((item) => (
                  <tr 
                    key={item.id} 
                    className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/40 transition-colors"
                  >
                    {/* Date */}
                    <td className="py-3.5 px-4 font-mono text-neutral-500 dark:text-neutral-400 tabular-nums">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{item.date}</span>
                      </div>
                      <span className="text-[10px] text-neutral-400 block mt-0.5">{item.time}</span>
                    </td>

                    {/* Image / Leaf Preview Thumbnail */}
                    <td className="py-3.5 px-4">
                      <div className="w-11 h-11 rounded-lg overflow-hidden bg-neutral-900 border border-neutral-700/50 flex items-center justify-center shrink-0">
                        {item.image ? (
                          <img src={item.image} alt="Leaf" className="w-full h-full object-cover" />
                        ) : (
                          <TomatoLeafArt 
                            pattern={
                              item.diseaseEn.includes('Early Blight') ? 'early_blight' :
                              item.diseaseEn.includes('Late Blight') ? 'late_blight' :
                              item.diseaseEn.includes('Yellow Leaf') ? 'yellow_curl' :
                              item.diseaseEn.includes('Bacterial') ? 'bacterial_spot' : 'healthy'
                            } 
                            className="w-full h-full" 
                          />
                        )}
                      </div>
                    </td>

                    {/* Disease Name */}
                    <td className="py-3.5 px-4">
                      <span className="font-bold text-neutral-900 dark:text-neutral-100 block">
                        {language === 'kn' ? item.diseaseKn : item.diseaseEn}
                      </span>
                      <span className="text-[11px] text-neutral-500 font-mono italic">
                        {item.pathogen}
                      </span>
                    </td>

                    {/* Confidence */}
                    <td className="py-3.5 px-4 font-mono font-semibold text-neutral-700 dark:text-neutral-300 tabular-nums">
                      {item.confidence}%
                    </td>

                    {/* Severity */}
                    <td className="py-3.5 px-4">
                      <span className={`inline-block px-2.5 py-0.5 text-[11px] font-bold rounded-md border ${getSeverityBadge(item.severity)}`}>
                        {item.severity}
                      </span>
                    </td>

                    {/* Crop Health */}
                    <td className="py-3.5 px-4 font-mono font-bold tabular-nums">
                      <span className={
                        item.cropHealth > 75 ? 'text-emerald-600' :
                        item.cropHealth > 45 ? 'text-amber-600' : 'text-red-600'
                      }>
                        {item.cropHealth}/100
                      </span>
                    </td>

                    {/* Action */}
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setActiveModalItem(item)}
                        className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 transition-colors cursor-pointer"
                      >
                        {t.viewDetails}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-neutral-100 dark:border-neutral-800">
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                Diagnostic Record Details
              </span>
              <button
                onClick={() => setActiveModalItem(null)}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <h2 className="text-xl font-bold text-neutral-900 dark:text-neutral-50">
                {language === 'kn' ? activeModalItem.diseaseKn : activeModalItem.diseaseEn}
              </h2>
              <p className="text-xs font-mono text-neutral-500 italic mt-0.5">
                {activeModalItem.pathogen}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 py-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
                <span className="text-neutral-400 block text-[11px]">Confidence</span>
                <span className="text-base font-bold tabular-nums text-neutral-900 dark:text-neutral-100">
                  {activeModalItem.confidence}%
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
                <span className="text-neutral-400 block text-[11px]">Severity</span>
                <span className="text-base font-bold tabular-nums text-neutral-900 dark:text-neutral-100">
                  {activeModalItem.severity}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
                <span className="text-neutral-400 block text-[11px]">Crop Health</span>
                <span className="text-base font-bold tabular-nums text-neutral-900 dark:text-neutral-100">
                  {activeModalItem.cropHealth}/100
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs">
              <span className="font-bold text-amber-800 dark:text-amber-300 block mb-1">
                Early Warning Summary:
              </span>
              <p className="text-amber-900/90 dark:text-amber-200 leading-relaxed">
                {language === 'kn' ? activeModalItem.earlyWarningKn : activeModalItem.earlyWarningEn}
              </p>
            </div>

            <div className="space-y-1.5 text-xs">
              <span className="font-bold text-neutral-900 dark:text-neutral-100 block">
                Prescribed Remedies:
              </span>
              <ul className="space-y-1 text-neutral-600 dark:text-neutral-300">
                {(language === 'kn' ? activeModalItem.treatmentsKn : activeModalItem.treatmentsEn).map((t, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-emerald-600 font-bold">•</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex justify-end">
              <button
                onClick={() => setActiveModalItem(null)}
                className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-900 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Close Report
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
