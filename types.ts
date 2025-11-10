import { FunctionDeclaration, Type } from "@google/genai";

export enum MainProductCategory {
  FOOD_BEVERAGES = 'Food & Beverages',
  FRESH_PRODUCE = 'Fresh Produce',
  PROCESSED_FOOD = 'Processed Food',
  DAIRY_PRODUCTS = 'Dairy Products',
  MEAT_POULTRY = 'Meat & Poultry',
  CONFECTIONERY_SNACKS = 'Confectionery & Snacks',
  COSMETICS_PERSONAL_CARE = 'Cosmetics & Personal Care',
  PHARMACEUTICALS = 'Pharmaceuticals',
  CHEMICALS = 'Chemicals',
  PLASTICS_PACKAGING = 'Plastics & Packaging',
  TEXTILES_APPAREL = 'Textiles & Apparel',
  LEATHER_GOODS = 'Leather Goods',
  FURNITURE = 'Furniture',
  HANDICRAFTS_HOME_DECOR = 'Handicrafts & Home Décor',
  CONSTRUCTION_MATERIALS = 'Construction Materials',
  METAL_PRODUCTS = 'Metal Products',
  ELECTRICAL_EQUIPMENT = 'Electrical Equipment',
  MACHINERY_TOOLS = 'Machinery & Tools',
  IT_SOFTWARE_SERVICES = 'IT & Software Services',
  EDUCATION_TRAINING_SERVICES = 'Education & Training Services',
  TOURISM_HOSPITALITY = 'Tourism & Hospitality',
  RENEWABLE_ENERGY_PRODUCTS = 'Renewable Energy Products',
  AUTOMOTIVE_PARTS = 'Automotive Parts',
  MEDICAL_DEVICES = 'Medical Devices',
  OTHER = 'Other (specify)',
}

export enum ExportDestinationRegion {
  MENA = 'Middle East & North Africa (MENA)',
  SUB_SAHARAN_AFRICA = 'Sub-Saharan Africa',
  EUROPEAN_UNION = 'European Union',
  NORTH_AMERICA = 'North America',
  ASIA_PACIFIC = 'Asia-Pacific',
  LATIN_AMERICA = 'Latin America',
  GCC = 'Gulf Cooperation Council (GCC)',
}

export interface AssessmentOption {
  text: string;
  score: number;
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  options: AssessmentOption[];
}

export interface Answer {
  questionId: string;
  selectedOption: AssessmentOption;
}

export interface CompanyInfo {
  companyName: string;
  mainProductCategory: MainProductCategory | '';
  countryOfOperation: string;
  targetExportDestination: ExportDestinationRegion | '';
  otherProductCategory?: string;
}

export interface ReportContent {
  readinessLevel: 'Low' | 'Moderate' | 'High';
  readinessInterpretation: string;
  keyStrengths: string[];
  gapsAndWeaknesses: string[];
  recommendedActions: {
    strategyPlanning: string[];
    marketDevelopment: string[];
    operationsQuality: string[];
    financialCompliance: string[];
    digitalInnovation: string[];
  };
  regionalGuidance: string;
  countryContext: string;
  nextSteps: string;
}

export const REPORT_SCHEMA: FunctionDeclaration['parameters'] = {
  type: Type.OBJECT,
  properties: {
    readinessLevel: {
      type: Type.STRING,
      description: 'The overall export and growth readiness level (Low, Moderate, or High).',
      enum: ['Low', 'Moderate', 'High'],
    },
    readinessInterpretation: {
      type: Type.STRING,
      description: 'An interpretation of the readiness level based on the total score and responses.',
    },
    keyStrengths: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
      description: '3-5 bullet points summarizing the company\'s key strengths from positive assessment responses.',
    },
    gapsAndWeaknesses: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
      description: '3-5 areas that need improvement based on the assessment.',
    },
    recommendedActions: {
      type: Type.OBJECT,
      properties: {
        strategyPlanning: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Specific and practical steps for Strategy & Planning.',
        },
        marketDevelopment: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Specific and practical steps for Market Development.',
        },
        operationsQuality: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Specific and practical steps for Operations & Quality.',
        },
        financialCompliance: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Specific and practical steps for Financial & Compliance.',
        },
        digitalInnovation: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: 'Specific and practical steps for Digital & Innovation.',
        },
      },
      description: 'Categorized specific and practical steps for improvement.',
    },
    regionalGuidance: {
      type: Type.STRING,
      description: 'A short paragraph on trade standards, buyer behavior, and documentation for the selected export destination region.',
    },
    countryContext: {
      type: Type.STRING,
      description: 'Short notes on the SME’s country, including trade ecosystem readiness, available support institutions, and export promotion opportunities.',
    },
    nextSteps: {
      type: Type.STRING,
      description: 'The concluding message for the report.',
    },
  },
  required: [
    'readinessLevel',
    'readinessInterpretation',
    'keyStrengths',
    'gapsAndWeaknesses',
    'recommendedActions',
    'regionalGuidance',
    'countryContext',
    'nextSteps',
  ],
};