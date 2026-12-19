export type Language = 'en' | 'kn';
export type Theme = 'light' | 'dark';
export type Page = 'home' | 'monitoring' | 'disease' | 'history' | 'trends' | 'recommendations';

export type SeverityLevel = 'Healthy' | 'Low' | 'Moderate' | 'Severe';

export interface SensorData {
  soilMoisture: number; // %
  temperature: number; // °C
  humidity: number; // %
  soilPh: number; // pH 0-14
  rainfall: number; // mm
  timestamp: string;
  moistureStatus: 'Low' | 'Optimal' | 'Excess';
  temperatureStatus: 'Low' | 'Optimal' | 'High';
  humidityStatus: 'Low' | 'Optimal' | 'High';
  phStatus: 'Acidic' | 'Ideal' | 'Alkaline';
  rainfallStatus: 'Dry' | 'Adequate' | 'Heavy';
}

export interface DiseaseInfo {
  id: string;
  slug: string;
  nameEn: string;
  nameKn: string;
  pathogen: string;
  defaultConfidence: number;
  cropHealthScore: number;
  severity: SeverityLevel;
  earlyWarningEn: string;
  earlyWarningKn: string;
  symptomsEn: string[];
  symptomsKn: string[];
  chemicalTreatmentEn: string[];
  chemicalTreatmentKn: string[];
  organicTreatmentEn: string[];
  organicTreatmentKn: string[];
  preventiveMeasuresEn: string[];
  preventiveMeasuresKn: string[];
  sampleImageUrl: string;
  leafSvgPattern: 'healthy' | 'early_blight' | 'late_blight' | 'bacterial_spot' | 'leaf_mold' | 'yellow_curl';
}

export interface HistoryItem {
  id: string;
  date: string;
  time: string;
  image: string;
  diseaseEn: string;
  diseaseKn: string;
  pathogen: string;
  confidence: number;
  severity: SeverityLevel;
  cropHealth: number;
  earlyWarningEn: string;
  earlyWarningKn: string;
  treatmentsEn: string[];
  treatmentsKn: string[];
}

export interface FarmerProfile {
  id: string;
  nameEn: string;
  nameKn: string;
  locationEn: string;
  locationKn: string;
  cropEn: string;
  cropKn: string;
  varietyEn: string;
  varietyKn: string;
  farmAreaEn: string;
  farmAreaKn: string;
  phone: string;
  soilTypeEn: string;
  soilTypeKn: string;
  memberSince: string;
}

export interface RecommendationCard {
  id: string;
  category: 'irrigation' | 'soil' | 'cropHealth' | 'diseaseMonitoring' | 'generalManagement';
  priority: 'high' | 'medium' | 'normal';
  titleEn: string;
  titleKn: string;
  descriptionEn: string;
  descriptionKn: string;
  actionEn: string;
  actionKn: string;
  status: 'pending' | 'completed';
}
