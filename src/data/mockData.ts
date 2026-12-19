import { DiseaseInfo, FarmerProfile, HistoryItem, RecommendationCard, SensorData } from '../types';

export const initialFarmerProfile: FarmerProfile = {
  id: "KA-AGRI-0001",
  nameEn: "Farmer",
  nameKn: "ರೈತ",
  locationEn: "Karnataka, India",
  locationKn: "ಕರ್ನಾಟಕ, ಭಾರತ",
  cropEn: "Tomato (Lycopersicon esculentum)",
  cropKn: "ಟೊಮೆಟೊ (ಅರ್ಕಾ ರಕ್ಷಕ್ ತಳಿ)",
  varietyEn: "Arka Rakshak F1 Hybrid",
  varietyKn: "ಅರ್ಕಾ ರಕ್ಷಕ್ ಎಫ್-1 ಹೈಬ್ರಿಡ್",
  farmAreaEn: "Not specified",
  farmAreaKn: "ನಮೂದಿಸಿಲ್ಲ",
  phone: "",
  soilTypeEn: "Red Sandy Loam (pH 6.5)",
  soilTypeKn: "ಕೆಂಪು ಗೋಡು ಮಣ್ಣು (pH 6.5)",
  memberSince: "2026"
};

export const defaultSensorData: SensorData = {
  soilMoisture: 62,
  temperature: 28,
  humidity: 72,
  soilPh: 6.5,
  rainfall: 12,
  timestamp: "Just now (Live)",
  moistureStatus: 'Optimal',
  temperatureStatus: 'Optimal',
  humidityStatus: 'High',
  phStatus: 'Ideal',
  rainfallStatus: 'Adequate'
};

export const diseaseCatalog: DiseaseInfo[] = [
  {
    id: "early_blight",
    slug: "early-blight",
    nameEn: "Tomato Early Blight",
    nameKn: "ಟೊಮೆಟೊ ಅರ್ಲಿ ಬ್ಲೈಟ್ (ಆಲ್ಟರ್ನೇರಿಯಾ)",
    pathogen: "Alternaria solani (Fungal Pathogen)",
    defaultConfidence: 96.4,
    cropHealthScore: 54,
    severity: "Moderate",
    earlyWarningEn: "Early target-like concentric lesions observed on lower leaves. Spreads rapidly under warm (24-29°C) and humid (>70%) conditions.",
    earlyWarningKn: "ಕೆಳಭಾಗದ ಎಲೆಗಳ ಮೇಲೆ ವೃತ್ತಾಕಾರದ ಕಂದು ಬಣ್ಣದ ಚುಕ್ಕೆಗಳು ಕಂಡುಬಂದಿವೆ. ಬೆಚ್ಚಗಿನ ವಾತಾವರಣ ಮತ್ತು 70% ಕ್ಕೂ ಹೆಚ್ಚಿನ ತೇವಾಂಶದಲ್ಲಿ ಈ ರೋಗ ವೇಗವಾಗಿ ಹರಡುತ್ತದೆ.",
    symptomsEn: [
      "Small brown-black spots with concentric rings ('bullseye' target pattern)",
      "Yellow chlorotic halos surrounding infected necrotic leaf margins",
      "Premature leaf drop starting from lower canopy upwards",
      "Stems show sunken dark elongated lesions"
    ],
    symptomsKn: [
      "ಎಲೆಗಳ ಮೇಲೆ ವೃತ್ತಾಕಾರದ ಕಂದು-ಕಪ್ಪು ಚುಕ್ಕೆಗಳು (ಗುರಿಯಾಕಾರದ ಗುರುತುಗಳು)",
      "ಚುಕ್ಕೆಗಳ ಸುತ್ತಲೂ ಹಳದಿ ಬಣ್ಣದ ವೃತ್ತ",
      "ಕೆಳಭಾಗದ ಎಲೆಗಳು ಒಣಗಿ ಉದುರುವುದು",
      "ಕಾಂಡದ ಮೇಲೆಯೂ ಕಪ್ಪು ಕಲೆಗಳು ಗೋಚರಿಸುವುದು"
    ],
    chemicalTreatmentEn: [
      "Foliar spray of Mancozeb 75% WP @ 2.5 g/L of water at 10-day intervals",
      "Or spray Chlorothalonil 75% WP @ 2 g/L or Azoxystrobin 23% SC @ 1 ml/L",
      "Ensure thorough coverage of lower foliage surfaces early in the morning"
    ],
    chemicalTreatmentKn: [
      "ಮ್ಯಾಂಕೋಜೆಬ್ 75% ಡಬ್ಲ್ಯೂಪಿ (Mancozeb) 2.5 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ (10 ದಿನಗಳ ಅಂತರದಲ್ಲಿ)",
      "ಅಥವಾ ಅಜಾಕ್ಸಿಸ್ಟ್ರೋಬಿನ್ (Azoxystrobin 23% SC) 1 ಮಿ.ಲೀ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ",
      "ಬೆಳಗಿನ ಜಾವ ಎಲೆಗಳ ಕೆಳಭಾಗಕ್ಕೆ ಸರಿಯಾಗಿ ತಲುಪುವಂತೆ ಸಿಂಪಡಣೆ ಮಾಡಿ"
    ],
    organicTreatmentEn: [
      "Foliar application of Trichoderma viride or Pseudomonas fluorescens @ 5 g/L",
      "Neem oil spray (10,000 ppm) @ 3 ml/L with emulsifier every 7 days",
      "Baking soda solution (5g sodium bicarbonate + 2ml liquid soap / liter)"
    ],
    organicTreatmentKn: [
      "ಟ್ರೈಕೋಡರ್ಮಾ ವಿರಿಡಿ ಅಥವಾ ಸ್ಯೂಡೋಮೊನಾಸ್ 5 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ",
      "ಬೇವಿನ ಎಣ್ಣೆ (10,000 ppm) 3 ಮಿ.ಲೀ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ 7 ದಿನಕ್ಕೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ",
      "ಅಡುಗೆ ಸೋಡಾ ದ್ರಾವಣ (5 ಗ್ರಾಂ ಸೋಡಾ + 2 ಮಿ.ಲೀ ಸಾಬೂನು ದ್ರಾವಣ ಪ್ರತಿ ಲೀಟರ್‌ಗೆ)"
    ],
    preventiveMeasuresEn: [
      "Prune bottom 12 inches of foliage to prevent soil splash onto leaves",
      "Install plastic mulch or straw to block soil-borne fungal spores",
      "Practice 3-year crop rotation without solanaceous crops (potato, brinjal)"
    ],
    preventiveMeasuresKn: [
      "ಮಣ್ಣಿನಿಂದ ನೀರು ಸಿಡಿದು ಎಲೆಗಳಿಗೆ ತಾಗದಂತೆ ಗಿಡದ ಕೆಳಗಿನ 1 ಅಡಿ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ",
      "ಪ್ಲಾಸ್ಟಿಕ್ ಮಲ್ಚಿಂಗ್ ಅಥವಾ ಒಣಹುಲ್ಲು ಬಳಸಿ ಮಣ್ಣನ್ನು ಮುಚ್ಚಿ",
      "ಟೊಮೆಟೊ, ಬದನೆ ಮತ್ತು ಆಲೂಗಡ್ಡೆ ಬೆಳೆಗಳ ಬದಲಿಗೆ ಬೆಳೆ ಪರಿವರ್ತನೆ ಮಾಡಿ"
    ],
    sampleImageUrl: "",
    leafSvgPattern: "early_blight"
  },
  {
    id: "late_blight",
    slug: "late-blight",
    nameEn: "Tomato Late Blight",
    nameKn: "ಟೊಮೆಟೊ ಲೇಟ್ ಬ್ಲೈಟ್ (ಮಾರಕ ಕೊಳೆ ರೋಗ)",
    pathogen: "Phytophthora infestans (Oomycete)",
    defaultConfidence: 98.2,
    cropHealthScore: 32,
    severity: "Severe",
    earlyWarningEn: "CRITICAL ALERT: Aggressive water-soaked lesions spreading rapidly under current 72% humidity and 28°C. Immediate curative action needed within 24 hours.",
    earlyWarningKn: "ತುರ್ತು ಎಚ್ಚರಿಕೆ: ಪ್ರಸ್ತುತ 72% ಆರ್ದ್ರತೆಯಿಂದಾಗಿ ಎಲೆ ಕೊಳೆ ರೋಗ ತೀವ್ರವಾಗಿ ಹರಡುತ್ತಿದೆ. ಮುಂದಿನ 24 ಗಂಟೆಗಳಲ್ಲಿ ತಕ್ಷಣ ರೋಗ ನಿಯಂತ್ರಣ ಔಷಧ ಸಿಂಪಡಿಸುವುದು ಕಡ್ಡಾಯ.",
    symptomsEn: [
      "Large, irregular water-soaked pale green lesions turning dark brown/purplish",
      "White downy/cottony fungal growth on underside of leaves in high moisture",
      "Rapid wilting and collapse of entire leaf clusters and green tomato fruits",
      "Foul rotting odor in densely planted rows"
    ],
    symptomsKn: [
      "ಎಲೆಗಳ ಮೇಲೆ ನೀರಿನಿಂದ ತೊಯ್ದಂತಿರುವ ದೊಡ್ಡ ಕಪ್ಪು-ಕಂದು ಬಣ್ಣದ ಚುಕ್ಕೆಗಳು",
      "ಹೆಚ್ಚಿನ ಆರ್ದ್ರತೆಯಿದ್ದಾಗ ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಬಿಳಿ ಬಣ್ಣದ ಶಿಲೀಂಧ್ರ ಬೂಜು",
      "ಗಿಡದ ಎಲೆಗಳು ಮತ್ತು ಹಸಿರು ಕಾಯಿಗಳು ತಕ್ಷಣ ಕೊಳೆತು ಒಣಗುವುದು",
      "ತೋಟದಲ್ಲಿ ಕೊಳೆತ ವಾಸನೆ ಬರುವುದು"
    ],
    chemicalTreatmentEn: [
      "Immediate curative spray: Metalaxyl 8% + Mancozeb 64% WP (Ridomil MZ) @ 2.5 g/L",
      "Follow up after 7 days with Cymoxanil 8% + Mancozeb 64% WP @ 2 g/L",
      "Dimethomorph 50% WP @ 1 g/L as alternating systemic rotation"
    ],
    chemicalTreatmentKn: [
      "ತಕ್ಷಣದ ಸಿಂಪಡಣೆ: ಮೆಟಾಲಾಕ್ಸಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ (ರಿಡೋಮಿಲ್ ಎಂ.ಝೆಡ್) 2.5 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ",
      "7 ದಿನಗಳ ನಂತರ ಸೈಮೋಕ್ಸಾನಿಲ್ + ಮ್ಯಾಂಕೋಜೆಬ್ 2 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಸಿಂಪಡಿಸಿ",
      "ಡೈಮೆಥೋಮಾರ್ಫ್ 50% ಡಬ್ಲ್ಯೂಪಿ 1 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಪರ್ಯಾಯವಾಗಿ ಬಳಸಿ"
    ],
    organicTreatmentEn: [
      "Copper hydroxide 53.8% DF (certified organic) @ 2 g/L to arrest spore mobility",
      "Horsetail (Equisetum) decoction rich in bio-silica to reinforce cuticle cell walls",
      "Bio-fungicide Bacillus subtilis @ 5 ml/L preventive spray"
    ],
    organicTreatmentKn: [
      "ತಾಮ್ರದ ದ್ರಾವಣ (Copper Hydroxide) 2 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಸಿಂಪಡಿಸಿ",
      "ಸಿಲಿಕಾ ಸಮೃದ್ಧ ನೈಸರ್ಗಿಕ ಕಷಾಯ ಸಿಂಪಡಿಸಿ ಎಲೆಗಳ ರೋಗ ನಿರೋಧಕ ಶಕ್ತಿ ಹೆಚ್ಚಿಸಿ",
      "ಬ್ಯಾಸಿಲಸ್ ಸಬ್ಟಿಲಿಸ್ (Bacillus subtilis) 5 ಮಿ.ಲೀ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ"
    ],
    preventiveMeasuresEn: [
      "Avoid overhead sprinkler irrigation; strictly use drip lines at root zone",
      "Immediately rogue and burn severely affected vines outside the field boundary",
      "Ensure wide vine spacing (90 cm x 60 cm) for canopy airflow"
    ],
    preventiveMeasuresKn: [
      "ಸ್ಪ್ರಿಂಕ್ಲರ್ ನೀರಾವರಿ ಬಳಸಬೇಡಿ, ಕೇವಲ ಹನಿ ನೀರಾವರಿ (Drip) ಮಾತ್ರ ಬಳಸಿ",
      "ರೋಗ ತೀವ್ರವಾಗಿರುವ ಗಿಡಗಳನ್ನು ತಕ್ಷಣ ಕಿತ್ತು ತೋಟದಿಂದ ದೂರ ಹಾಕಿ ಸುಟ್ಟುಹಾಕಿ",
      "ಗಿಡಗಳ ನಡುವೆ ಸಾಕಷ್ಟು ಗಾಳಿಯಾಡಲು ಸರಿಯಾದ ಅಂತರ ಕಾಪಾಡಿಕೊಳ್ಳಿ"
    ],
    sampleImageUrl: "",
    leafSvgPattern: "late_blight"
  },
  {
    id: "bacterial_spot",
    slug: "bacterial-spot",
    nameEn: "Bacterial Spot",
    nameKn: "ಟೊಮೆಟೊ ಬ್ಯಾಕ್ಟೀರಿಯಲ್ ಸ್ಪಾಟ್ (ಚುಕ್ಕೆ ರೋಗ)",
    pathogen: "Xanthomonas vesicatoria (Bacterium)",
    defaultConfidence: 94.7,
    cropHealthScore: 61,
    severity: "Moderate",
    earlyWarningEn: "Bacterial infection identified. Rain splash and high humidity accelerate leaf defoliation and blistered fruit spots.",
    earlyWarningKn: "ಬ್ಯಾಕ್ಟೀರಿಯಾ ರೋಗ ದೃಢಪಟ್ಟಿದೆ. ಮಳೆ ಹನಿ ಸಿಡಿಯುವುದರಿಂದ ಮತ್ತು ಆರ್ದ್ರತೆಯಿಂದ ಈ ಚುಕ್ಕೆಗಳು ಕಾಯಿ ಮತ್ತು ಹಣ್ಣುಗಳಿಗೆ ಹರಡಬಹುದು.",
    symptomsEn: [
      "Tiny (1-3mm) circular black greasy spots on foliage",
      "Leaves develop a tattered, shot-hole appearance as spot centers drop out",
      "Yellowing foliage leading to significant blossom drop",
      "Small raised scab-like lesions on green tomato fruits"
    ],
    symptomsKn: [
      "ಎಲೆಗಳ ಮೇಲೆ ಸಣ್ಣ (1-3 ಮಿ.ಮೀ) ಎಣ್ಣೆಯಂತಿರುವ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು",
      "ಚುಕ್ಕೆಗಳ ಮಧ್ಯಭಾಗ ಉದುರಿ ಎಲೆಗಳಲ್ಲಿ ಸಣ್ಣ ರಂಧ್ರಗಳು ಉಂಟಾಗುವುದು",
      "ಎಲೆಗಳು ಹಳದಿಯಾಗಿ ಹೂವುಗಳು ಉದುರುವುದು",
      "ಕಾಯಿಗಳ ಮೇಲೂ ಸಣ್ಣ ಗುಳ್ಳೆಗಳಂತ ಕಲೆಗಳು ಮೂಡುವುದು"
    ],
    chemicalTreatmentEn: [
      "Copper oxychloride 50% WP @ 3 g/L combined with Streptocycline @ 0.5 g / 10 L water",
      "Kasugamycin 3% SL @ 2 ml/L foliar spray in alternating cycles"
    ],
    chemicalTreatmentKn: [
      "ಕಾಪರ್ ಆಕ್ಸಿಕ್ಲೋರೈಡ್ 3 ಗ್ರಾಂ + ಸ್ಟ್ರೆಪ್ಟೊಸೈಕ್ಲಿನ್ 0.5 ಗ್ರಾಂ (10 ಲೀಟರ್ ನೀರಿಗೆ) ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ",
      "ಕಸುಗಾಮೈಸಿನ್ (Kasugamycin 3% SL) 2 ಮಿ.ಲೀ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಬೆರೆಸಿ ಸಿಂಪಡಿಸಿ"
    ],
    organicTreatmentEn: [
      "Cow urine fermented decoction (Gomutra 10%) + neem leaf extract foliar wash",
      "Liquid bio-fertilizer with antagonistic Rhizobacteria soil drench"
    ],
    organicTreatmentKn: [
      "ಗೋಮೂತ್ರ (10%) ಮತ್ತು ಬೇವಿನ ಕಷಾಯ ಮಿಶ್ರಣವನ್ನು ಎಲೆಗಳ ಮೇಲೆ ಸಿಂಪಡಿಸಿ",
      "ರೋಗನಿರೋಧಕ ಜೀವಾಣುಗಳನ್ನು ಬುಡಕ್ಕೆ ಸುರಿಯಿರಿ"
    ],
    preventiveMeasuresEn: [
      "Never work in wet fields or handle foliage while morning dew is present",
      "Use certified disease-free seeds treated with hot water (50°C for 25 mins)",
      "Disinfect pruning shears with 10% sodium hypochlorite solution between rows"
    ],
    preventiveMeasuresKn: [
      "ಎಲೆಗಳ ಮೇಲೆ ಇಬ್ಬನಿ ಇರುವಾಗ ತೋಟದಲ್ಲಿ ಯಾವುದೇ ಕೆಲಸ ಮಾಡಬೇಡಿ",
      "ಪ್ರಮಾಣೀಕೃತ ಬೀಜೋಪಚಾರ ಮಾಡಿದ ಬೀಜಗಳನ್ನೇ ಬಿತ್ತನೆ ಮಾಡಿ",
      "ಕತ್ತರಿಸುವ ಕತ್ತರಿಗಳನ್ನು ಡೆಟಾಲ್ ಅಥವಾ ಸೋಂಕು ನಿವಾರಕದಿಂದ ಸ್ವಚ್ಛಗೊಳಿಸಿ"
    ],
    sampleImageUrl: "",
    leafSvgPattern: "bacterial_spot"
  },
  {
    id: "yellow_curl",
    slug: "yellow-curl-virus",
    nameEn: "Tomato Yellow Leaf Curl Virus (TYLCV)",
    nameKn: "ಟೊಮೆಟೊ ಹಳದಿ ಎಲೆ ಸುರುಟು ವೈರಸ್",
    pathogen: "Begomovirus (Transmitted by Bemisia tabaci / Whitefly)",
    defaultConfidence: 97.5,
    cropHealthScore: 45,
    severity: "Severe",
    earlyWarningEn: "Viral infection vector alert: Transmitted by silverleaf whiteflies. Stunts plant growth, cupping leaves upward with severe fruit set reduction.",
    earlyWarningKn: "ವೈರಸ್ ಎಚ್ಚರಿಕೆ: ಇದು ಬಿಳಿನೊಣಗಳಿಂದ ಹರಡುತ್ತದೆ. ಗಿಡಗಳು ಗಿಡ್ಡವಾಗಿ ಎಲೆಗಳು ಮೇಲ್ಮುಖವಾಗಿ ಸುರುಟಿಕೊಳ್ಳುತ್ತವೆ ಮತ್ತು ಹೂವು, ಕಾಯಿ ಕಟ್ಟುವುದಿಲ್ಲ.",
    symptomsEn: [
      "Upward cupping and curling of leaf margins, severe reduction in leaf size",
      "Interveinal yellowing (chlorosis) especially on younger terminal shoots",
      "Bushy, stunted erect growth habit with bushy crowns",
      "Flower abortion; fruits remain small and fail to ripen uniformly"
    ],
    symptomsKn: [
      "ಎಲೆಗಳು ಮೇಲ್ಮುಖವಾಗಿ ಬಟ್ಟಲಿನಂತೆ ಸುರುಟಿಕೊಳ್ಳುವುದು ಮತ್ತು ಗಾತ್ರ ಚಿಕ್ಕದಾಗುವುದು",
      "ಹೊಸ ಎಲೆಗಳ ನರಗಳ ಮಧ್ಯೆ ಹಳದಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುವುದು",
      "ಗಿಡದ ಬೆಳವಣಿಗೆ ಕುಂಠಿತವಾಗಿ ಗಿಡ್ಡವಾಗುವುದು",
      "ಹೂವುಗಳು ಉದುರಿ ಕಾಯಿಗಳು ಸರಿಯಾಗಿ ಬಲಿಯದಿರುವುದು"
    ],
    chemicalTreatmentEn: [
      "Vector control (Whitefly): Thiamethoxam 25% WG @ 0.3 g/L or Acetamiprid 20% SP @ 0.5 g/L",
      "Diafenthiuron 50% WP @ 1.2 g/L for knocking down nymphal instars",
      "No curative chemical exists for the plant virus once inside vascular bundles"
    ],
    chemicalTreatmentKn: [
      "ಬಿಳಿನೊಣಗಳ ನಿಯಂತ್ರಣ: ಥಯಾಮೆಥಾಕ್ಸಮ್ (Thiamethoxam 25% WG) 0.3 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಸಿಂಪಡಿಸಿ",
      "ಅಥವಾ ಅಸಿಟಾಮಿಪ್ರಿಡ್ (Acetamiprid 20% SP) 0.5 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಸಿಂಪಡಿಸಿ",
      "ವೈರಸ್ ಒಮ್ಮೆ ಗಿಡಕ್ಕೆ ಹೊಕ್ಕರೆ ರಾಸಾಯನಿಕದಿಂದ ಗುಣಪಡಿಸಲಾಗದು, ನೊಣಗಳನ್ನು ತಡೆಯುವುದೇ ಮುಖ್ಯ"
    ],
    organicTreatmentEn: [
      "Install 30 yellow sticky traps per acre at canopy height to capture whiteflies",
      "Spray 5% Neem Seed Kernel Extract (NSKE) or Agniastra at 5-day intervals",
      "Lecanicillium lecanii (entomopathogenic fungus) @ 5 g/L to parasitize whiteflies"
    ],
    organicTreatmentKn: [
      "ಎಕರೆಗೆ 30 ಹಳದಿ ಜಿಗುಟು ಬಲೆಗಳನ್ನು (Yellow Sticky Traps) ತೋಟದಲ್ಲಿ ಅಳವಡಿಸಿ",
      "5% ಬೇವಿನ ಬೀಜದ ಕಷಾಯ (NSKE) ಅಥವಾ ಅಗ್ನಿಯಸ್ತ್ರವನ್ನು 5 ದಿನಗಳಿಗೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ",
      "ಲೆಕಾನಿಸಿಲಿಯಮ್ ಶಿಲೀಂಧ್ರ 5 ಗ್ರಾಂ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಸಿಂಪಡಿಸಿ ಬಿಳಿನೊಣ ನಾಶಪಡಿಸಿ"
    ],
    preventiveMeasuresEn: [
      "Use 40-mesh insect-proof netting in seedling nursery before transplanting",
      "Grow border crops like maize, sorghum or bajra (3 rows) as physical wind barrier",
      "Promptly uproot and destroy infected stunt plants in airtight sacks"
    ],
    preventiveMeasuresKn: [
      "ಸಸಿ ಮಡಿಯಲ್ಲಿ 40-ಮೆಶ್ ನೈಲಾನ್ ಬಲೆ ಬಳಸಿ ಸಸಿ ಬೆಳೆಸಿ",
      "ತೋಟದ ಸುತ್ತಲೂ 3 ಸಾಲು ಜೋಳ ಅಥವಾ ರಾಗಿ ಬೆಳೆಸಿ ನೊಣಗಳು ಗಾಳಿಗೆ ಬರದಂತೆ ತಡೆಯಿರಿ",
      "ರೋಗಪೀಡಿತ ಗಿಡಗಳನ್ನು ತಕ್ಷಣ ಕಿತ್ತು ಗೋಣಿಚೀಲದಲ್ಲಿ ಹಾಕಿ ಸುಟ್ಟುಹಾಕಿ"
    ],
    sampleImageUrl: "",
    leafSvgPattern: "yellow_curl"
  },
  {
    id: "septoria",
    slug: "septoria-leaf-spot",
    nameEn: "Septoria Leaf Spot",
    nameKn: "ಸೆಪ್ಟೋರಿಯಾ ಎಲೆ ಚುಕ್ಕೆ ರೋಗ",
    pathogen: "Septoria lycopersici (Fungal Pathogen)",
    defaultConfidence: 93.8,
    cropHealthScore: 68,
    severity: "Low",
    earlyWarningEn: "Early onset spotted on lower foliage. Favorable weather for sporulation due to recent 12mm rainfall.",
    earlyWarningKn: "ಕೆಳಗಿನ ಎಲೆಗಳಲ್ಲಿ ಸಣ್ಣ ಚುಕ್ಕೆಗಳು ಕಂಡುಬಂದಿವೆ. ಇತ್ತೀಚಿನ ಮಳೆಯಿಂದಾಗಿ ಇದು ಹರಡುವ ಸಂಭವವಿದೆ, ನಿಯಂತ್ರಣ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ.",
    symptomsEn: [
      "Numerous circular spots (1.5-3mm) with gray centers and dark brown margins",
      "Tiny black specks (pycnidia) visible inside the center of each spot",
      "Progressive yellowing of leaf blade around spots followed by leaf drop",
      "Stems and petioles show small elliptical spots"
    ],
    symptomsKn: [
      "ಎಲೆಗಳ ಮೇಲೆ ಬೂದು ಮಧ್ಯಭಾಗ ಮತ್ತು ಕಂದು ಅಂಚಿನ ಸಣ್ಣ ದುಂಡಗಿನ ಚುಕ್ಕೆಗಳು",
      "ಚುಕ್ಕೆಗಳ ಮಧ್ಯದಲ್ಲಿ ಸಣ್ಣ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸುವುದು",
      "ಚುಕ್ಕೆಯ ಸುತ್ತಲಿನ ಎಲೆ ಹಳದಿಯಾಗಿ ಉದುರುವುದು",
      "ಕಾಂಡ ಮತ್ತು ಎಲೆಯ ತೊಟ್ಟಿನ ಮೇಲೂ ಕಲೆಗಳು ಕಾಣಿಸುವುದು"
    ],
    chemicalTreatmentEn: [
      "Chlorothalonil 75% WP @ 2 g/L or Difenoconazole 25% EC @ 0.5 ml/L",
      "Apply protective spray every 10-14 days during wet spells"
    ],
    chemicalTreatmentKn: [
      "ಕ್ಲೋರೋಥಾಲೋನಿಲ್ (Chlorothalonil) 2 ಗ್ರಾಂ ಅಥವಾ ಡೈಫೆನೊಕೊನಜೋಲ್ 0.5 ಮಿ.ಲೀ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ ಸಿಂಪಡಿಸಿ",
      "ಮಳೆಯ ವಾತಾವರಣವಿದ್ದರೆ 10-14 ದಿನಗಳಿಗೊಮ್ಮೆ ಸಿಂಪಡಿಸಿ"
    ],
    organicTreatmentEn: [
      "Bio-fungicide copper soap solution or Bordeaux mixture (1%)",
      "Garlic and chilli extract spray (antifungal natural allicin content)"
    ],
    organicTreatmentKn: [
      "ಬೋರ್ಡೋ ದ್ರಾವಣ (1%) ಅಥವಾ ತಾಮ್ರದ ನೈಸರ್ಗಿಕ ದ್ರಾವಣ ಸಿಂಪಡಿಸಿ",
      "ಬೆಳ್ಳುಳ್ಳಿ ಮತ್ತು ಹಸಿಮೆಣಸಿನ ಕಷಾಯ ಸಿಂಪಡಿಸಿ"
    ],
    preventiveMeasuresEn: [
      "Mulch soil surface with reflective silver-black film to minimize spore dispersal",
      "Stake vines vertically on bamboo trellises to elevate foliage off ground level"
    ],
    preventiveMeasuresKn: [
      "ಬೆಳ್ಳಿ-ಕಪ್ಪು ಮಲ್ಚಿಂಗ್ ಶೀಟ್ ಬಳಸಿ ಮಣ್ಣನ್ನು ಮುಚ್ಚಿ",
      "ಬಿದಿರಿನ ಕಡ್ಡಿ ಅಥವಾ ತಂತಿಯ ಸಹಾಯದಿಂದ ಗಿಡಗಳನ್ನು ಮೇಲಕ್ಕೆ ಕಟ್ಟಿ"
    ],
    sampleImageUrl: "",
    leafSvgPattern: "bacterial_spot"
  },
  {
    id: "healthy_leaf",
    slug: "healthy",
    nameEn: "Healthy Tomato Leaf",
    nameKn: "ಆರೋಗ್ಯಕರ ಟೊಮೆಟೊ ಎಲೆ (ಯಾವುದೇ ರೋಗವಿಲ್ಲ)",
    pathogen: "None (Optimal Physiological State)",
    defaultConfidence: 99.1,
    cropHealthScore: 98,
    severity: "Healthy",
    earlyWarningEn: "Optimal crop condition. Leaves exhibit robust chlorophyll pigmentation, crisp margins, and strong vascular integrity.",
    earlyWarningKn: "ಬೆಳೆ ಅತ್ಯುತ್ತಮ ಆರೋಗ್ಯ ಸ್ಥಿತಿಯಲ್ಲಿದೆ. ಎಲೆಗಳು ದಟ್ಟ ಹಸಿರಾಗಿದ್ದು, ಯಾವುದೇ ರೋಗದ ಲಕ್ಷಣಗಳಿಲ್ಲ. ಇದೇ ಪೋಷಕಾಂಶ ನಿರ್ವಹಣೆ ಮುಂದುವರಿಸಿ.",
    symptomsEn: [
      "Vibrant uniform deep green coloration across upper and lower epidermis",
      "Symmetrical serrated leaf margins with no necrotic spots or lesions",
      "Turgid petiole structure with active photosynthetic transpiration",
      "No pest webbing, frass, or honeydew secretions detected"
    ],
    symptomsKn: [
      "ಎಲೆಗಳು ಸಮೃದ್ಧ ಹಸಿರು ಬಣ್ಣದಿಂದ ಕೂಡಿದ್ದು ಯಾವುದೇ ಕಲೆಗಳಿಲ್ಲ",
      "ಎಲೆಯ ಅಂಚುಗಳು ನೈಸರ್ಗಿಕವಾಗಿದ್ದು ಗಟ್ಟಿಯಾಗಿವೆ",
      "ಸಸ್ಯವು ಸಮೃದ್ಧವಾಗಿ ಸೂರ್ಯನ ಬೆಳಕು ಮತ್ತು ಪೋಷಕಾಂಶ ಪಡೆಯುತ್ತಿದೆ",
      "ಯಾವುದೇ ಕೀಟ ಅಥವಾ ಶಿಲೀಂಧ್ರದ ಬಾಧೆ ಇಲ್ಲ"
    ],
    chemicalTreatmentEn: [
      "No chemical pesticide required. Avoid unnecessary agrochemical toxicity.",
      "Maintain scheduled micronutrient foliar spray (Zinc, Boron, Calcium) at flowering stage"
    ],
    chemicalTreatmentKn: [
      "ಯಾವುದೇ ಕ್ರಿಮಿನಾಶಕದ ಅಗತ್ಯವಿಲ್ಲ. ಅನಗತ್ಯ ಔಷಧಿ ಸಿಂಪಡಿಸಬೇಡಿ.",
      "ಹೂವಾಡುವ ಹಂತದಲ್ಲಿ ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳನ್ನು (ಜಿಂಕ್, ಬೋರಾನ್, ಕ್ಯಾಲ್ಸಿಯಂ) ಮಾತ್ರ ಸಿಂಪಡಿಸಿ"
    ],
    organicTreatmentEn: [
      "Monthly prophylactic Jeevamrutha soil application (200 L/acre)",
      "Panchagavya foliar nutrition (30 ml/L) for stimulating vegetative vigor"
    ],
    organicTreatmentKn: [
      "ತಿಂಗಳಿಗೊಮ್ಮೆ 200 ಲೀಟರ್ ಜೀವಾಮೃತವನ್ನು ಹನಿ ನೀರಾವರಿ ಮೂಲಕ ಹಾಯಿಸಿ",
      "ಗಿಡದ ಸಮೃದ್ಧ ಬೆಳವಣಿಗೆಗೆ ಪಂಚಗವ್ಯ (30 ಮಿ.ಲೀ ಪ್ರತಿ ಲೀಟರ್ ನೀರಿಗೆ) ಸಿಂಪಡಿಸಿ"
    ],
    preventiveMeasuresEn: [
      "Continue calibrated drip irrigation as per soil sensor moisture thresholds",
      "Keep scouting twice weekly for any early pest or aphid colonies"
    ],
    preventiveMeasuresKn: [
      "ಸೆನ್ಸರ್‌ನಲ್ಲಿ ತೇವಾಂಶ ನೋಡಿ ನಿಯಮಿತವಾಗಿ ಹನಿ ನೀರಾವರಿ ನೀಡಿ",
      "ವಾರಕ್ಕೆ ಎರಡು ಬಾರಿ ತೋಟದಲ್ಲಿ ಎಲೆಗಳ ಕೆಳಭಾಗವನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿರಿ"
    ],
    sampleImageUrl: "",
    leafSvgPattern: "healthy"
  }
];

export const initialHistoryData: HistoryItem[] = [
  {
    id: "hist-001",
    date: "2026-10-01",
    time: "09:45 AM",
    image: "",
    diseaseEn: "Tomato Early Blight",
    diseaseKn: "ಟೊಮೆಟೊ ಅರ್ಲಿ ಬ್ಲೈಟ್",
    pathogen: "Alternaria solani",
    confidence: 96.4,
    severity: "Moderate",
    cropHealth: 54,
    earlyWarningEn: "Concentric target lesions spreading on Row 4 lower canopy.",
    earlyWarningKn: "4ನೇ ಸಾಲಿನ ಗಿಡಗಳ ಕೆಳ ಎಲೆಗಳಲ್ಲಿ ಚುಕ್ಕೆಗಳು ಕಂಡುಬಂದಿವೆ.",
    treatmentsEn: ["Mancozeb 75% WP @ 2.5 g/L", "Neem oil spray (10,000 ppm)"],
    treatmentsKn: ["ಮ್ಯಾಂಕೋಜೆಬ್ 2.5 ಗ್ರಾಂ/ಲೀಟರ್", "ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಣೆ"]
  },
  {
    id: "hist-002",
    date: "2026-09-28",
    time: "04:15 PM",
    image: "",
    diseaseEn: "Healthy Tomato Leaf",
    diseaseKn: "ಆರೋಗ್ಯಕರ ಟೊಮೆಟೊ ಎಲೆ",
    pathogen: "None (Healthy)",
    confidence: 99.1,
    severity: "Healthy",
    cropHealth: 98,
    earlyWarningEn: "Transplanted Plot B showed robust foliage with zero disease symptoms.",
    earlyWarningKn: "ಪ್ಲಾಟ್ ಬಿ ನಲ್ಲಿರುವ ಗಿಡಗಳು ಯಾವುದೇ ರೋಗವಿಲ್ಲದೆ ಆರೋಗ್ಯವಾಗಿವೆ.",
    treatmentsEn: ["Jeevamrutha root drenching", "Micro-nutrients spray"],
    treatmentsKn: ["ಜೀವಾಮೃತ ಹಾಯಿಸುವುದು", "ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳ ಸಿಂಪಡಣೆ"]
  },
  {
    id: "hist-003",
    date: "2026-09-24",
    time: "11:20 AM",
    image: "",
    diseaseEn: "Tomato Yellow Leaf Curl Virus",
    diseaseKn: "ಟೊಮೆಟೊ ಹಳದಿ ಎಲೆ ಸುರುಟು ವೈರಸ್",
    pathogen: "Begomovirus (Whitefly)",
    confidence: 97.5,
    severity: "Severe",
    cropHealth: 45,
    earlyWarningEn: "Identified whitefly vector clusters on border rows. Yellow sticky traps deployed.",
    earlyWarningKn: "ಅಂಚಿನ ಸಾಲುಗಳಲ್ಲಿ ಬಿಳಿನೊಣಗಳ ಕಾಟ ಹೆಚ್ಚಾಗಿ ಎಲೆ ಸುರುಟು ಕಾಣಿಸಿಕೊಂಡಿದೆ.",
    treatmentsEn: ["Thiamethoxam 25% WG @ 0.3 g/L", "30 Yellow Sticky Traps/Acre"],
    treatmentsKn: ["ಥಯಾಮೆಥಾಕ್ಸಮ್ 0.3 ಗ್ರಾಂ/ಲೀಟರ್", "ಹಳದಿ ಜಿಗುಟು ಬಲೆಗಳು"]
  },
  {
    id: "hist-004",
    date: "2026-09-18",
    time: "08:30 AM",
    image: "",
    diseaseEn: "Bacterial Spot",
    diseaseKn: "ಬ್ಯಾಕ್ಟೀರಿಯಲ್ ಸ್ಪಾಟ್",
    pathogen: "Xanthomonas vesicatoria",
    confidence: 94.7,
    severity: "Moderate",
    cropHealth: 61,
    earlyWarningEn: "Water-soaked leaf punctures following heavy rain shower.",
    earlyWarningKn: "ಮಳೆಯ ನಂತರ ನೀರಿನಂತಹ ಕಪ್ಪು ಚುಕ್ಕೆಗಳು ಕಾಣಿಸಿಕೊಂಡಿವೆ.",
    treatmentsEn: ["Copper oxychloride 3 g/L + Streptocycline 0.5 g / 10 L"],
    treatmentsKn: ["ಕಾಪರ್ ಆಕ್ಸಿಕ್ಲೋರೈಡ್ 3 ಗ್ರಾಂ + ಸ್ಟ್ರೆಪ್ಟೊಸೈಕ್ಲಿನ್"]
  }
];

export const initialRecommendations: RecommendationCard[] = [
  {
    id: "rec-1",
    category: "irrigation",
    priority: "normal",
    titleEn: "Drip Irrigation Schedule: Soil Moisture at 62%",
    titleKn: "ಹನಿ ನೀರಾವರಿ ವೇಳಾಪಟ್ಟಿ: ಮಣ್ಣಿನ ತೇವಾಂಶ 62% ಇದೆ",
    descriptionEn: "Current soil moisture (62%) is within optimal root uptake threshold (55-70%). Postpone continuous drip run by 18 hours. Run standard 30-minute pulse fertigation cycle tomorrow morning at 06:30 AM.",
    descriptionKn: "ಪ್ರಸ್ತುತ ಮಣ್ಣಿನ ತೇವಾಂಶ 62% ಇದ್ದು, ಇದು ಗಿಡದ ಬೇರುಗಳಿಗೆ ಸೂಕ್ತವಾಗಿದೆ (55-70%). ಇಂದಿನ ನೀರಾವರಿಯನ್ನು 18 ಗಂಟೆ ಮುಂದೂಡಿ. ನಾಳೆ ಬೆಳಿಗ್ಗೆ 6:30 ಕ್ಕೆ ಕೇವಲ 30 ನಿಮಿಷ ಹನಿ ನೀರು ಹಾಯಿಸಿ.",
    actionEn: "Postpone evening irrigation pulse",
    actionKn: "ಸಂಜೆಯ ನೀರಾವರಿ ಸ್ಥಗಿತಗೊಳಿಸಿ",
    status: "pending"
  },
  {
    id: "rec-2",
    category: "diseaseMonitoring",
    priority: "high",
    titleEn: "Fungal Spore Germination Warning (Humidity 72%)",
    titleKn: "ಶಿಲೀಂಧ್ರ ರೋಗ ಎಚ್ಚರಿಕೆ (ಗಾಳಿಯ ಆರ್ದ್ರತೆ 72% ಹೆಚ್ಚಾಗಿದೆ)",
    descriptionEn: "Ambient relative humidity is at 72% combined with 28°C temperature. This microclimate window is prime for Early Blight and Late Blight oospore germination. Apply prophylactic Mancozeb or Trichoderma spray.",
    descriptionKn: "ವಾತಾವರಣದಲ್ಲಿ 72% ಆರ್ದ್ರತೆ ಮತ್ತು 28°C ತಾಪಮಾನವಿದೆ. ಇದು ಅರ್ಲಿ ಬ್ಲೈಟ್ ಮತ್ತು ಲೇಟ್ ಬ್ಲೈಟ್ ರೋಗ ಹರಡಲು ಅನುಕೂಲಕರವಾಗಿದೆ. ಮುನ್ನೆಚ್ಚರಿಕೆಯಾಗಿ ಮ್ಯಾಂಕೋಜೆಬ್ ಅಥವಾ ಟ್ರೈಕೋಡರ್ಮಾ ಸಿಂಪಡಿಸಿ.",
    actionEn: "Schedule preventative fungicide spray",
    actionKn: "ಶಿಲೀಂಧ್ರನಾಶಕ ಸಿಂಪಡಣೆಗೆ ಸಿದ್ಧತೆ ಮಾಡಿಕೊಳ್ಳಿ",
    status: "pending"
  },
  {
    id: "rec-3",
    category: "soil",
    priority: "normal",
    titleEn: "Balanced Soil pH 6.5 Nutrient Assimilation",
    titleKn: "ಮಣ್ಣಿನ ಪಿ.ಎಚ್ 6.5: ಪೋಷಕಾಂಶ ಹೀರಿಕೆಗೆ ಅತ್ಯುತ್ತಮ ಸ್ಥಿತಿ",
    descriptionEn: "Soil pH of 6.5 is in the gold standard zone for tomatoes (6.0 - 6.8). Macro elements (N, P, K) and Calcium are readily bioavailable. No lime or gypsum amendment is needed this week.",
    descriptionKn: "ಮಣ್ಣಿನ ಪಿ.ಎಚ್ 6.5 ಇರುವುದು ಟೊಮೆಟೊ ಬೆಳೆಗೆ ಅತ್ಯಂತ ಶ್ರೇಷ್ಠ. ಸಾರಜನಕ, ರಂಜಕ, ಪೊಟ್ಯಾಷ್ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ಸುಲಭವಾಗಿ ಗಿಡಕ್ಕೆ ಸಿಗುತ್ತದೆ. ಸುಣ್ಣ ಅಥವಾ ಜಿಪ್ಸಮ್ ಹಾಕುವ ಅಗತ್ಯವಿಲ್ಲ.",
    actionEn: "Maintain baseline fertigation doses",
    actionKn: "ನಿಯಮಿತ ಗೊಬ್ಬರ ನಿರ್ವಹಣೆ ಮುಂದುವರಿಸಿ",
    status: "completed"
  },
  {
    id: "rec-4",
    category: "cropHealth",
    priority: "medium",
    titleEn: "Lower Canopy Pruning & Staking Maintenance",
    titleKn: "ಕೆಳಭಾಗದ ಎಲೆಗಳ ಕಟಾವು ಮತ್ತು ಗೂಟಗಳಿಗೆ ಕಟ್ಟುವಿಕೆ",
    descriptionEn: "To minimize soil-to-leaf fungal splash from recent 12 mm rainfall, prune senescent lower foliage up to 25 cm from soil bed. Check trellis wire tension across rows 1 to 6.",
    descriptionKn: "ಇತ್ತೀಚಿನ 12 ಮಿ.ಮೀ ಮಳೆಯಿಂದ ಮಣ್ಣು ಎಲೆಗೆ ತಾಗದಂತೆ ತಡೆಯಲು ನೆಲದಿಂದ 1 ಅಡಿ ಎತ್ತರದವರೆಗಿನ ಕೆಳ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ ತೆಗೆಯಿರಿ. ಗಿಡಗಳನ್ನು ತಂತಿಗೆ ಕಟ್ಟಿ ನಿಲ್ಲಿಸಿ.",
    actionEn: "Prune lower 25cm foliage on rows 1-6",
    actionKn: "1 ರಿಂದ 6 ನೇ ಸಾಲಿನ ಕೆಳ ಎಲೆಗಳನ್ನು ಕತ್ತರಿಸಿ",
    status: "pending"
  },
  {
    id: "rec-5",
    category: "generalManagement",
    priority: "normal",
    titleEn: "Yellow Sticky Trap Inspection for Whiteflies",
    titleKn: "ಬಿಳಿನೊಣಗಳ ನಿಯಂತ್ರಣಕ್ಕೆ ಹಳದಿ ಬಲೆಗಳ ಪರಿಶೀಲನೆ",
    descriptionEn: "Inspect field perimeter yellow traps for silverleaf whitefly counts. If count exceeds 5 flies per trap, prepare botanical neem oil spray before TYLCV vector establishes.",
    descriptionKn: "ಹಳದಿ ಬಲೆಗಳಿಗೆ ಬಿದ್ದಿರುವ ಬಿಳಿನೊಣಗಳ ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ಪ್ರತಿ ಬಲೆಗೆ 5 ಕ್ಕೂ ಹೆಚ್ಚು ನೊಣಗಳಿದ್ದರೆ ಬೇವಿನ ಎಣ್ಣೆ ಸಿಂಪಡಿಸಿ.",
    actionEn: "Check perimeter yellow traps",
    actionKn: "ಹಳದಿ ಜಿಗುಟು ಬಲೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ",
    status: "completed"
  }
];

// Historical trends data for charts
export const historicalTrendData = [
  { day: "Mon", temp: 26, humidity: 65, moisture: 58, rain: 0, ph: 6.4, diseaseIncidence: 1 },
  { day: "Tue", temp: 27, humidity: 68, moisture: 55, rain: 2, ph: 6.4, diseaseIncidence: 1 },
  { day: "Wed", temp: 29, humidity: 64, moisture: 68, rain: 0, ph: 6.5, diseaseIncidence: 2 },
  { day: "Thu", temp: 25, humidity: 82, moisture: 74, rain: 12, ph: 6.5, diseaseIncidence: 4 },
  { day: "Fri", temp: 27, humidity: 76, moisture: 66, rain: 4, ph: 6.5, diseaseIncidence: 3 },
  { day: "Sat", temp: 28, humidity: 72, moisture: 62, rain: 0, ph: 6.5, diseaseIncidence: 2 },
  { day: "Sun (Today)", temp: 28, humidity: 72, moisture: 62, rain: 0, ph: 6.5, diseaseIncidence: 1 },
];
