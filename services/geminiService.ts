import { GoogleGenAI, Type } from "@google/genai";
import { CompanyInfo, Answer, ReportContent, REPORT_SCHEMA } from '../types';
import { ASSESSMENT_QUESTIONS } from '../constants'; // Corrected import

interface GenerateReportParams {
  assessmentAnswers: Answer[];
  companyInfo: CompanyInfo;
  totalScore: number;
}

export const generateReadinessReport = async ({
  assessmentAnswers,
  companyInfo,
  totalScore,
}: GenerateReportParams): Promise<ReportContent> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-2.5-pro"; // Using Pro for complex reasoning and structured output

  const assessmentSummary = assessmentAnswers.map(answer => {
    // With ASSESSMENT_QUESTIONS correctly imported, 'find' will now work as expected.
    const question = ASSESSMENT_QUESTIONS.find(q => q.id === answer.questionId);
    return `${question?.question}: ${answer.selectedOption.text} (Score: ${answer.selectedOption.score})`;
  }).join('\n');

  const prompt = `
You are an expert export development consultant and business growth strategist specializing in SME readiness diagnostics.
Your task is to analyze the provided SME assessment data and company information to generate a comprehensive Export & Growth Readiness Report and Action Plan.

Here is the company information:
- Company Name: ${companyInfo.companyName}
- Main Product Category: ${companyInfo.mainProductCategory} ${companyInfo.mainProductCategory === 'Other (specify)' && companyInfo.otherProductCategory ? `(${companyInfo.otherProductCategory})` : ''}
- Country of Operation: ${companyInfo.countryOfOperation}
- Target Export Destination: ${companyInfo.targetExportDestination}

Here are the assessment results (total score: ${totalScore}/100):
${assessmentSummary}

Based on this data, please generate a personalized Export & Growth Action Plan structured as a JSON object, strictly following the provided JSON schema.
The JSON output should contain all required fields.

Guidelines for generating the report sections:
1.  **Readiness Level:** Assign a level (Low, Moderate, High).
    -   Low: Total score < 40
    -   Moderate: Total score 40-70
    -   High: Total score > 70
    Provide an interpretation based on the total score and the qualitative responses.
2.  **Key Strengths:** Identify 3-5 specific positive aspects indicated by higher scores and strong responses.
3.  **Gaps and Weaknesses:** Identify 3-5 specific areas that need improvement, based on lower scores or less confident responses.
4.  **Recommended Actions:**
    -   Provide specific, practical, and actionable steps.
    -   Categorize them under: Strategy & Planning, Market Development, Operations & Quality, Financial & Compliance, Digital & Innovation.
    -   Each category should have 2-4 distinct action items.
5.  **Regional Guidance:** Based on the selected Target Export Destination, provide a short paragraph (2-4 sentences) on relevant trade standards, buyer behavior, and typical documentation requirements for that region.
6.  **Country Context:** Based on the SME’s Country of Operation, provide short notes (2-4 sentences) on its trade ecosystem readiness, available support institutions, and export promotion opportunities. If specific details are not known, provide general advice for SMEs in that country.
7.  **Next Steps:** Conclude with the exact phrase: "This readiness plan is a starting point to guide your export growth journey. Review your priority actions, seek advisory support, and revisit your progress every 6 months."

Ensure the tone is motivational, professional, and practical. Avoid generic language and make the report sound like a real consultant’s output.
`;

    try {
      const response = await ai.models.generateContent({
        model: model,
        contents: { parts: [{ text: prompt }] }, // Corrected to use structured contents
        config: {
          responseMimeType: "application/json",
          responseSchema: REPORT_SCHEMA,
          temperature: 0.7, // Adjust temperature for creativity vs. consistency
          topP: 0.95,
          topK: 64,
          thinkingConfig: { thinkingBudget: 24576 } // Increase thinking budget for complex task
        },
      });

      const jsonStr = response.text.trim();
      return JSON.parse(jsonStr);
    } catch (error) {
      console.error("Error generating report from Gemini:", error);
      // Attempt to parse if it's a specific API error with a message
      if (error instanceof Error) {
          throw new Error(`Failed to generate report: ${error.message}`);
      }
      throw new Error("Failed to generate report due to an unknown API error.");
    }
};