import React, { useState, useRef, useEffect } from 'react';
import { Language, DiseaseInfo, HistoryItem } from '../types';
import { translations } from '../data/translations';
import { diseaseCatalog } from '../data/mockData';
import { TomatoLeafArt } from './TomatoLeafArt';
import { analyzeLeafImage, PixelAnalysisResult } from '../utils/imageAnalysis';
import { 
  UploadCloud, 
  Scan, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldAlert, 
  Sparkles, 
  FileText, 
  RefreshCw, 
  BookmarkPlus, 
  Camera,
  Layers,
  Check,
  Printer,
  Crosshair,
  Sliders,
  Eye,
  Info
} from 'lucide-react';

interface DiseaseDetectionPageProps {
  language: Language;
  onSaveToHistory: (record: HistoryItem) => void;
}

export const DiseaseDetectionPage: React.FC<DiseaseDetectionPageProps> = ({
  language,
  onSaveToHistory
}) => {
  const t = translations[language];
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageElementRef = useRef<HTMLImageElement>(null);

  // States
  const [selectedDisease, setSelectedDisease] = useState<DiseaseInfo>(diseaseCatalog[0]);
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [analysisStep, setAnalysisStep] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Computer Vision real pixel analysis results
  const [pixelResults, setPixelResults] = useState<PixelAnalysisResult | null>(null);
  const [showLesionOverlay, setShowLesionOverlay] = useState(true);

  // When a preset sample is selected, reset custom image and run quick baseline analysis
  const handleSelectSample = (disease: DiseaseInfo) => {
    setSelectedDisease(disease);
    setCustomImage(null);
    setHasAnalyzed(false);
    setSavedSuccess(false);
    setPixelResults(null);
  };

  // When a user selects or uploads an image
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setCustomImage(result);
        setHasAnalyzed(false);
        setSavedSuccess(false);
        setPixelResults(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Analyze leaf action
  const handleAnalyze = async () => {
    setIsScanning(true);
    setSavedSuccess(false);
    setScanProgress(15);
    setAnalysisStep(language === 'kn' ? 'ಎಲೆಯ ಮೇಲ್ಮೈ ಮತ್ತು ಪಿಕ್ಸೆಲ್ ಸ್ಕ್ಯಾನಿಂಗ್...' : 'Initializing foliar segmentation & pixel scanning...');

    setTimeout(() => {
      setScanProgress(45);
      setAnalysisStep(language === 'kn' ? 'ಕ್ಲೋರೋಫಿಲ್ ಮತ್ತು ಕಂದು ಚುಕ್ಕೆಗಳ ಪತ್ತೆ...' : 'Computing color histogram (Chlorophyll vs Necrosis)...');
    }, 600);

    setTimeout(() => {
      setScanProgress(80);
      setAnalysisStep(language === 'kn' ? 'ಎಐ ಮಾಡೆಲ್ ಮತ್ತು ರೋಗಕಾರಕ ಹೊಂದಾಣಿಕೆ...' : 'Extracting lesion centroids & matching ResNet-50 taxonomy...');
    }, 1200);

    // Run real computer vision analysis
    let analysis: PixelAnalysisResult;
    if (customImage) {
      analysis = await analyzeLeafImage(customImage);
    } else {
      // Simulate on selected disease SVG
      analysis = {
        greenPercentage: selectedDisease.severity === 'Healthy' ? 94 : selectedDisease.severity === 'Severe' ? 42 : 68,
        yellowPercentage: selectedDisease.slug === 'yellow-curl-virus' ? 32 : 12,
        brownNecroticPercentage: selectedDisease.severity === 'Severe' ? 40 : selectedDisease.severity === 'Moderate' ? 18 : 3,
        totalLeafPixels: 12000,
        detectedSpotsCount: selectedDisease.severity === 'Healthy' ? 0 : 5,
        spotLocations: [
          { x: 44, y: 38, radius: 18 },
          { x: 56, y: 52, radius: 22 },
          { x: 38, y: 64, radius: 15 }
        ],
        predictedDisease: selectedDisease,
        calculatedConfidence: selectedDisease.defaultConfidence,
        calculatedHealthScore: selectedDisease.cropHealthScore,
        calculatedSeverity: selectedDisease.severity
      };
    }

    setTimeout(() => {
      setScanProgress(100);
      setPixelResults(analysis);
      setSelectedDisease(analysis.predictedDisease);
      setIsScanning(false);
      setHasAnalyzed(true);
      setAnalysisStep('');
    }, 1800);
  };

  const handleSaveReport = () => {
    const newRecord: HistoryItem = {
      id: `hist-${Date.now().toString().slice(-4)}`,
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: customImage || '',
      diseaseEn: selectedDisease.nameEn,
      diseaseKn: selectedDisease.nameKn,
      pathogen: selectedDisease.pathogen,
      confidence: pixelResults?.calculatedConfidence || selectedDisease.defaultConfidence,
      severity: pixelResults?.calculatedSeverity || selectedDisease.severity,
      cropHealth: pixelResults?.calculatedHealthScore || selectedDisease.cropHealthScore,
      earlyWarningEn: selectedDisease.earlyWarningEn,
      earlyWarningKn: selectedDisease.earlyWarningKn,
      treatmentsEn: selectedDisease.chemicalTreatmentEn.slice(0, 2),
      treatmentsKn: selectedDisease.chemicalTreatmentKn.slice(0, 2)
    };

    onSaveToHistory(newRecord);
    setSavedSuccess(true);
  };

  const handlePrintReport = () => {
    window.print();
  };

  const currentConfidence = pixelResults ? pixelResults.calculatedConfidence : selectedDisease.defaultConfidence;
  const currentHealth = pixelResults ? pixelResults.calculatedHealthScore : selectedDisease.cropHealthScore;
  const currentSeverity = pixelResults ? pixelResults.calculatedSeverity : selectedDisease.severity;

  const getSeverityBadgeClass = (sev: string) => {
    switch (sev) {
      case 'Healthy':
        return 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300';
      case 'Low':
        return 'text-blue-700 bg-blue-50 dark:bg-blue-950/60 border-blue-300';
      case 'Moderate':
        return 'text-amber-700 bg-amber-50 dark:bg-amber-950/60 border-amber-300';
      case 'Severe':
        return 'text-red-700 bg-red-50 dark:bg-red-950/60 border-red-300';
      default:
        return 'text-neutral-700 bg-neutral-100 border-neutral-300';
    }
  };

  return (
    <div className="space-y-8 pb-16">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 tracking-tight">
            {t.detectionTitle}
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1 max-w-2xl">
            {t.detectionSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>AI Diagnostic Engine Active</span>
          </span>
        </div>
      </div>

      {/* Main Grid: Upload & Preview on Left, Analysis Controls & Results on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (5 cols): Leaf Scanner & Image Box */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Main Visual Box with Scanner effect */}
          <div className="relative overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-700 dark:border-neutral-800 aspect-square flex items-center justify-center p-3 shadow-xl">
            {customImage ? (
              <img
                ref={imageElementRef}
                src={customImage}
                alt="Uploaded Tomato Leaf"
                className="w-full h-full object-contain rounded-xl select-none"
              />
            ) : (
              <TomatoLeafArt
                pattern={selectedDisease.leafSvgPattern}
                className="w-full h-full"
              />
            )}

            {/* AI Lesion Centroid Highlights (Heatmap Overlay) */}
            {hasAnalyzed && showLesionOverlay && pixelResults && (
              <div className="absolute inset-0 pointer-events-none p-4">
                {pixelResults.spotLocations.map((spot, idx) => (
                  <div
                    key={idx}
                    className="absolute rounded-full border-2 border-dashed border-red-500 bg-red-500/20 animate-pulse flex items-center justify-center"
                    style={{
                      left: `${spot.x}%`,
                      top: `${spot.y}%`,
                      width: `${spot.radius * 2}px`,
                      height: `${spot.radius * 2}px`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  >
                    <span className="text-[9px] font-mono font-bold text-white bg-red-600 px-1 rounded-xs">
                      #{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* AI Scanning Beam Laser Effect */}
            {isScanning && (
              <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                {/* Horizontal laser scan beam */}
                <div className="absolute w-full h-1.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_20px_#10b981] animate-scan-line" />
                
                {/* Grid overlay */}
                <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] opacity-30" />

                {/* HUD Reticle */}
                <div className="absolute inset-6 border border-emerald-500/40 rounded-lg pointer-events-none flex flex-col justify-between p-3">
                  <div className="flex justify-between text-[11px] font-mono text-emerald-400 font-semibold">
                    <span>AI_ANALYSIS: {scanProgress}%</span>
                    <span>RESOLUTION: 1080P</span>
                  </div>
                  <div className="self-center p-3 rounded-full border-2 border-emerald-400 text-emerald-400 text-sm font-mono animate-ping">
                    +
                  </div>
                  <div className="flex justify-between text-[11px] font-mono text-emerald-400">
                    <span>SPECTRUM: FOLIAR</span>
                    <span>TARGET: Alternaria/Phytophthora</span>
                  </div>
                </div>
              </div>
            )}

            {/* Bottom Floating Status Bar */}
            <div className="absolute bottom-3 left-3 right-3 bg-neutral-950/85 backdrop-blur-md px-3 py-2 rounded-xl border border-neutral-700/60 flex items-center justify-between text-xs text-neutral-300">
              <span className="truncate font-semibold">
                {customImage ? "Uploaded Leaf Photo" : (language === 'kn' ? selectedDisease.nameKn.split('(')[0] : selectedDisease.nameEn)}
              </span>
              <span className="text-[11px] text-emerald-400 font-mono tabular-nums">
                {hasAnalyzed ? `Confidence ${currentConfidence}%` : "Ready to Analyze"}
              </span>
            </div>
          </div>

          {/* Toggle Lesion Highlights */}
          {hasAnalyzed && (
            <div className="flex items-center justify-between px-2 py-1 text-xs text-neutral-500">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showLesionOverlay}
                  onChange={(e) => setShowLesionOverlay(e.target.checked)}
                  className="w-4 h-4 rounded text-emerald-600 accent-emerald-600"
                />
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  Highlight Detected Lesions & Spots
                </span>
              </label>

              {pixelResults && (
                <span className="text-[11px] font-mono text-emerald-600">
                  {pixelResults.detectedSpotsCount} spots flagged
                </span>
              )}
            </div>
          )}

          {/* Action buttons under scanner */}
          <div className="space-y-3">
            <button
              onClick={handleAnalyze}
              disabled={isScanning}
              className="w-full py-3.5 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-emerald-600 via-emerald-500 to-lime-600 hover:from-emerald-500 hover:to-lime-500 active:scale-[0.99] transition-all shadow-lg shadow-emerald-700/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
            >
              {isScanning ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>{analysisStep || t.analyzingText}</span>
                </>
              ) : (
                <>
                  <Scan className="w-4 h-4" />
                  <span>{hasAnalyzed ? t.reanalyzeBtn : t.analyzeButton}</span>
                </>
              )}
            </button>

            {/* Upload or Take photo button */}
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="py-2.5 px-3 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <UploadCloud className="w-4 h-4 text-emerald-600" />
                <span>Upload Leaf Photo</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="py-2.5 px-3 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Camera className="w-4 h-4 text-emerald-600" />
                <span>Take Photo</span>
              </button>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
          </div>

          {/* Quick Preset Leaf Samples Selector */}
          <div className="pt-2">
            <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 block mb-2">
              {t.orSelectSample}
            </span>

            <div className="grid grid-cols-3 gap-2">
              {diseaseCatalog.map((item) => {
                const isSelected = selectedDisease.id === item.id && !customImage;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleSelectSample(item)}
                    className={`p-2.5 rounded-xl text-left border transition-all text-xs cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 shadow-xs'
                        : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-700'
                    }`}
                  >
                    <span className="font-semibold text-neutral-900 dark:text-neutral-100 line-clamp-1">
                      {language === 'kn' ? item.nameKn.split('(')[0] : item.nameEn}
                    </span>
                    <span className="text-[10px] text-neutral-500 block mt-1">
                      {item.severity}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column (7 cols): Diagnostic Results and Prescriptions */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Results Card */}
          <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 sm:p-7 border border-neutral-200 dark:border-neutral-800 shadow-sm transition-all space-y-6">
            
            {/* Header: Diagnosis Name */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-neutral-100 dark:border-neutral-800 gap-3">
              <div>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block">
                  {t.diagnosisResultTitle}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-neutral-50 mt-1">
                  {language === 'kn' ? selectedDisease.nameKn : selectedDisease.nameEn}
                </h2>
                <p className="text-xs font-mono text-neutral-500 italic mt-0.5">
                  {selectedDisease.pathogen}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-xs font-bold px-3 py-1 rounded-lg border ${getSeverityBadgeClass(currentSeverity)}`}>
                  {currentSeverity} Severity
                </span>
              </div>
            </div>

            {/* Metrics Strip: Confidence & Crop Health Index */}
            <div className="grid grid-cols-2 gap-4">
              
              {/* Metric 1: AI Model Confidence */}
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
                <span className="text-xs text-neutral-500 dark:text-neutral-400 block">{t.confidence}</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-2xl font-extrabold text-neutral-900 dark:text-neutral-100 tabular-nums">
                    {currentConfidence}
                  </span>
                  <span className="text-xs font-semibold text-neutral-500">%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden mt-2">
                  <div 
                    className="h-full bg-emerald-600 rounded-full transition-all duration-700" 
                    style={{ width: `${currentConfidence}%` }} 
                  />
                </div>
              </div>

              {/* Metric 2: Crop Health Index */}
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800">
                <span className="text-xs text-neutral-500 dark:text-neutral-400 block">{t.cropHealthScore}</span>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className={`text-2xl font-extrabold tabular-nums ${
                    currentHealth > 75 
                      ? 'text-emerald-600 dark:text-emerald-400' 
                      : currentHealth > 45 
                      ? 'text-amber-600 dark:text-amber-400' 
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    {currentHealth}
                  </span>
                  <span className="text-xs font-semibold text-neutral-500">/ 100</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden mt-2">
                  <div 
                    className={`h-full rounded-full transition-all duration-700 ${
                      currentHealth > 75 
                        ? 'bg-emerald-600' 
                        : currentHealth > 45 
                        ? 'bg-amber-500' 
                        : 'bg-red-500'
                    }`} 
                    style={{ width: `${currentHealth}%` }} 
                  />
                </div>
              </div>

            </div>

            {/* Extracted Pixel Spectrum Bar */}
            {pixelResults && (
              <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-200 dark:border-neutral-700/60 space-y-2 text-xs">
                <div className="flex justify-between items-center text-neutral-700 dark:text-neutral-300 font-semibold">
                  <span>Leaf Tissue Colorimetric Spectrum:</span>
                  <span className="font-mono text-neutral-500 tabular-nums">
                    {pixelResults.detectedSpotsCount} Lesions Detected
                  </span>
                </div>

                <div className="flex h-2.5 rounded-full overflow-hidden w-full bg-neutral-200 dark:bg-neutral-700">
                  <div 
                    className="bg-emerald-500" 
                    style={{ width: `${pixelResults.greenPercentage}%` }} 
                    title={`Healthy Chlorophyll: ${pixelResults.greenPercentage}%`} 
                  />
                  <div 
                    className="bg-yellow-400" 
                    style={{ width: `${pixelResults.yellowPercentage}%` }} 
                    title={`Chlorosis Yellowing: ${pixelResults.yellowPercentage}%`} 
                  />
                  <div 
                    className="bg-amber-800" 
                    style={{ width: `${pixelResults.brownNecroticPercentage}%` }} 
                    title={`Necrotic Spots: ${pixelResults.brownNecroticPercentage}%`} 
                  />
                </div>

                <div className="flex justify-between text-[11px] text-neutral-500 pt-0.5">
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span>Chlorophyll: {pixelResults.greenPercentage}%</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-yellow-400" />
                    <span>Chlorosis: {pixelResults.yellowPercentage}%</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-800" />
                    <span>Necrosis: {pixelResults.brownNecroticPercentage}%</span>
                  </span>
                </div>
              </div>
            )}

            {/* Early Warning Bulletin */}
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-800 dark:text-amber-300">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{t.earlyWarning}</span>
              </div>
              <p className="text-amber-900/90 dark:text-amber-200 leading-relaxed pl-5">
                {language === 'kn' ? selectedDisease.earlyWarningKn : selectedDisease.earlyWarningEn}
              </p>
            </div>

            {/* Characteristic Symptoms */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wide block">
                {t.symptoms}
              </span>
              <ul className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-300">
                {(language === 'kn' ? selectedDisease.symptomsKn : selectedDisease.symptomsEn).map((sym, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold mt-0.5">•</span>
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prescriptions: Chemical and Organic */}
            <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-4">
              
              {/* Chemical Treatment Section */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-900 dark:text-neutral-100">
                  <ShieldAlert className="w-4 h-4 text-blue-600" />
                  <span>{t.chemicalTreatment}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/40 border border-neutral-100 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-300 space-y-1.5">
                  {(language === 'kn' ? selectedDisease.chemicalTreatmentKn : selectedDisease.chemicalTreatmentEn).map((chem, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-blue-500 font-bold shrink-0">{idx + 1}.</span>
                      <span>{chem}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Organic Treatment Section */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-900 dark:text-neutral-100">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>{t.organicTreatment}</span>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-xs text-neutral-600 dark:text-neutral-300 space-y-1.5">
                  {(language === 'kn' ? selectedDisease.organicTreatmentKn : selectedDisease.organicTreatmentEn).map((org, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-600 font-bold shrink-0">🌿</span>
                      <span>{org}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Action Buttons: Save to History & Print Prescription */}
            <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintReport}
                  className="px-3 py-2 rounded-xl text-xs font-semibold border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-200 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Prescription Slip</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {savedSuccess && (
                  <span className="text-xs text-emerald-600 font-semibold flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" />
                    <span>Saved!</span>
                  </span>
                )}

                <button
                  onClick={handleSaveReport}
                  disabled={savedSuccess}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                    savedSuccess
                      ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 cursor-default'
                      : 'bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-white text-white dark:text-neutral-900 shadow-xs'
                  }`}
                >
                  <BookmarkPlus className="w-3.5 h-3.5" />
                  <span>{savedSuccess ? t.completed : t.saveDiagnosisBtn}</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
