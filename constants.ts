import { AssessmentQuestion, MainProductCategory, ExportDestinationRegion } from './types';

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 'q1',
    question: 'Do you currently export any products?',
    options: [
      { text: 'Yes, regularly to multiple markets.', score: 5 },
      { text: 'Yes, occasionally to one or two markets.', score: 3 },
      { text: 'No, but we have considered it.', score: 1 },
      { text: 'No, we have no current plans to export.', score: 0 },
    ],
  },
  {
    id: 'q2',
    question: 'What percentage of your total sales comes from exports?',
    options: [
      { text: 'More than 25%.', score: 5 },
      { text: '10-25%.', score: 4 },
      { text: 'Less than 10%.', score: 2 },
      { text: '0%.', score: 0 },
    ],
  },
  {
    id: 'q3',
    question: 'Do you have a written business or export strategy?',
    options: [
      { text: 'Yes, a comprehensive and regularly updated export strategy.', score: 5 },
      { text: 'Yes, a general business strategy with some export mentions.', score: 4 },
      { text: 'Partially, we have some informal plans.', score: 2 },
      { text: 'No, we operate without a formal written strategy.', score: 0 },
    ],
  },
  {
    id: 'q4',
    question: 'Do you have a dedicated person or team for export sales?',
    options: [
      { text: 'Yes, a dedicated and experienced export team/manager.', score: 5 },
      { text: 'Yes, one person handles export tasks alongside other duties.', score: 3 },
      { text: 'No, domestic sales handles any export inquiries.', score: 1 },
      { text: 'No, export sales are not currently prioritized.', score: 0 },
    ],
  },
  {
    id: 'q5',
    question: 'How well do you understand your target export markets and consumer needs?',
    options: [
      { text: 'Very well, with ongoing market intelligence and consumer insights.', score: 5 },
      { text: 'Fairly well, based on some research and general knowledge.', score: 4 },
      { text: 'Limited understanding, mostly anecdotal.', score: 2 },
      { text: 'Poorly, we mostly rely on unsolicited inquiries.', score: 0 },
    ],
  },
  {
    id: 'q6',
    question: 'Have you conducted market research or feasibility studies for new markets?',
    options: [
      { text: 'Yes, for all potential new markets with clear action plans.', score: 5 },
      { text: 'Yes, for a few key markets, but not consistently.', score: 3 },
      { text: 'No, we mostly rely on distributors or agents for market insights.', score: 1 },
      { text: 'No, we have not conducted any formal studies.', score: 0 },
    ],
  },
  {
    id: 'q7',
    question: 'Do you currently meet international product standards or certifications (ISO, CE, FDA, etc.)?',
    options: [
      { text: 'Yes, our products consistently meet or exceed relevant international standards.', score: 5 },
      { text: 'Yes, for some products/markets, but not all.', score: 3 },
      { text: 'Partially, we are in the process of obtaining certifications.', score: 2 },
      { text: 'No, we primarily meet domestic standards.', score: 0 },
    ],
  },
  {
    id: 'q8',
    question: 'How strong is your branding and marketing material in English or the target market language?',
    options: [
      { text: 'Excellent, professionally translated and culturally adapted for target markets.', score: 5 },
      { text: 'Good, available in English and generally understandable.', score: 4 },
      { text: 'Moderate, primarily in our local language, with basic English versions.', score: 2 },
      { text: 'Weak, marketing materials are limited and not localized.', score: 0 },
    ],
  },
  {
    id: 'q9',
    question: 'Do you have a company website and digital presence optimized for international buyers?',
    options: [
      { text: 'Yes, our website is multilingual, mobile-responsive, and optimized for international SEO/leads.', score: 5 },
      { text: 'Yes, a good English website with some international features.', score: 4 },
      { text: 'Basic website, mostly focused on domestic customers.', score: 2 },
      { text: 'No, or a very minimal online presence.', score: 0 },
    ],
  },
  {
    id: 'q10',
    question: 'How stable and scalable is your production capacity to meet large export orders?',
    options: [
      { text: 'Highly stable with significant excess capacity, capable of rapid scaling.', score: 5 },
      { text: 'Stable, with ability to scale up for moderate increases in demand.', score: 4 },
      { text: 'Can handle current orders, but large export orders would be challenging.', score: 2 },
      { text: 'Limited capacity, primarily focused on domestic demand.', score: 0 },
    ],
  },
  {
    id: 'q11',
    question: 'Do you have reliable suppliers and logistics partners for export operations?',
    options: [
      { text: 'Yes, well-established relationships with reliable international logistics and suppliers.', score: 5 },
      { text: 'Yes, some experience but always seeking better partners.', score: 3 },
      { text: 'Partially, we handle most logistics internally or use ad-hoc solutions.', score: 1 },
      { text: 'No, this is an area of concern for us.', score: 0 },
    ],
  },
  {
    id: 'q12',
    question: 'How experienced is your team in export documentation, customs, and compliance?',
    options: [
      { text: 'Very experienced with in-house expertise and a strong track record.', score: 5 },
      { text: 'Some experience, can manage with external support when needed.', score: 3 },
      { text: 'Limited experience, we find this challenging.', score: 1 },
      { text: 'No experience, we are unfamiliar with these processes.', score: 0 },
    ],
  },
  {
    id: 'q13',
    question: 'How strong are your financial resources and access to export financing tools?',
    options: [
      { text: 'Strong financial health with access to various export financing options.', score: 5 },
      { text: 'Adequate resources for current operations, exploring financing options.', score: 3 },
      { text: 'Limited financial resources, making export expansion difficult.', score: 1 },
      { text: 'Weak financial position, unable to support export initiatives.', score: 0 },
    ],
  },
  {
    id: 'q14',
    question: 'Do you have export pricing and costing mechanisms suitable for international markets?',
    options: [
      { text: 'Yes, sophisticated models for international pricing, including Incoterms.', score: 5 },
      { text: 'Yes, basic pricing models adapted for some export markets.', score: 3 },
      { text: 'No, we use domestic pricing for exports which is often uncompetitive.', score: 1 },
      { text: 'No clear pricing strategy for international markets.', score: 0 },
    ],
  },
  {
    id: 'q15',
    question: 'Do you use any CRM, ERP, or digital management tools?',
    options: [
      { text: 'Yes, integrated CRM/ERP systems that support international operations.', score: 5 },
      { text: 'Yes, separate tools for different functions, some digital.', score: 3 },
      { text: 'Limited use of digital tools, mostly manual processes.', score: 1 },
      { text: 'No, we rely almost entirely on manual processes.', score: 0 },
    ],
  },
  {
    id: 'q16',
    question: 'How well do you monitor your performance, KPIs, and client feedback?',
    options: [
      { text: 'Comprehensive monitoring of international KPIs and active client feedback loops.', score: 5 },
      { text: 'Some monitoring for domestic sales, limited for exports.', score: 3 },
      { text: 'Irregular monitoring, reactive to issues rather than proactive.', score: 1 },
      { text: 'No formal monitoring processes in place.', score: 0 },
    ],
  },
  {
    id: 'q17',
    question: 'How innovative or adaptive is your company to product and process improvements?',
    options: [
      { text: 'Highly innovative, with dedicated R&D and continuous improvement processes.', score: 5 },
      { text: 'Adaptive, we respond to market trends and feedback with improvements.', score: 4 },
      { text: 'Somewhat resistant to change, improvements are rare.', score: 2 },
      { text: 'Not innovative, we stick to proven products and processes.', score: 0 },
    ],
  },
  {
    id: 'q18',
    question: 'Do you have partnerships with export promotion agencies or trade chambers?',
    options: [
      { text: 'Yes, active and beneficial partnerships with multiple organizations.', score: 5 },
      { text: 'Yes, some engagement but not deeply involved.', score: 3 },
      { text: 'No, but we are aware of their existence.', score: 1 },
      { text: 'No, and not aware of such organizations.', score: 0 },
    ],
  },
  {
    id: 'q19',
    question: 'How do you assess risk (currency, political, supply chain, etc.) when exporting?',
    options: [
      { text: 'Systematic risk assessment with mitigation strategies in place for all export activities.', score: 5 },
      { text: 'Informal risk assessment, mostly reactive to immediate concerns.', score: 3 },
      { text: 'Limited awareness or assessment of export-related risks.', score: 1 },
      { text: 'We do not formally assess risks.', score: 0 },
    ],
  },
  {
    id: 'q20',
    question: 'How committed is your leadership to grow internationally?',
    options: [
      { text: 'Highly committed, with international growth as a strategic priority.', score: 5 },
      { text: 'Moderately committed, willing to explore opportunities.', score: 4 },
      { text: 'Slightly committed, international growth is a secondary consideration.', score: 2 },
      { text: 'Not committed, focus is purely domestic.', score: 0 },
    ],
  },
];

export const PRODUCT_CATEGORIES = Object.values(MainProductCategory);
export const EXPORT_DESTINATION_REGIONS = Object.values(ExportDestinationRegion);
