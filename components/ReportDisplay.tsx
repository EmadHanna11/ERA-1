import React from 'react';
import { ReportContent, CompanyInfo } from '../types';

interface ReportDisplayProps {
  report: ReportContent;
  companyInfo: CompanyInfo;
  onRestart: () => void;
}

const ReportDisplay: React.FC<ReportDisplayProps> = ({ report, companyInfo, onRestart }) => {
  const renderList = (items: string[] | undefined) => (
    <ul className="list-disc pl-5 space-y-1 text-gray-700">
      {(items || []).map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );

  const renderSection = (title: string, content: React.ReactNode) => (
    <div className="mb-8 p-6 bg-white rounded-lg shadow-sm border border-gray-100">
      <h3 className="text-xl font-bold text-blue-700 mb-3">{title}</h3>
      <div className="text-gray-800 leading-relaxed">
        {content}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-gray-50 p-4 sm:p-6 lg:p-8">
      <h2 className="text-3xl font-bold text-blue-800 text-center mb-8">
        Export & Growth Readiness Report
      </h2>

      {renderSection(
        '1. Company Overview',
        <div className="space-y-2">
          <p><strong className="text-blue-600">Company Name:</strong> {companyInfo.companyName}</p>
          <p><strong className="text-blue-600">Main Product Category:</strong> {companyInfo.mainProductCategory} {companyInfo.mainProductCategory === 'Other (specify)' && companyInfo.otherProductCategory ? `(${companyInfo.otherProductCategory})` : ''}</p>
          <p><strong className="text-blue-600">Country of Operation:</strong> {companyInfo.countryOfOperation}</p>
          <p><strong className="text-blue-600">Target Export Destination:</strong> {companyInfo.targetExportDestination}</p>
        </div>
      )}

      {renderSection(
        '2. Readiness Summary',
        <>
          <p className={`text-2xl font-semibold mb-2 ${
            report.readinessLevel === 'High' ? 'text-green-600' :
            report.readinessLevel === 'Moderate' ? 'text-yellow-600' :
            'text-red-600'
          }`}>
            Readiness Level: {report.readinessLevel}
          </p>
          <p>{report.readinessInterpretation}</p>
        </>
      )}

      {renderSection(
        '3. Strengths',
        renderList(report.keyStrengths)
      )}

      {renderSection(
        '4. Gaps and Needs',
        renderList(report.gapsAndWeaknesses)
      )}

      {renderSection(
        '5. Recommended Actions',
        <div className="space-y-6">
          <div>
            <h4 className="font-semibold text-lg text-blue-600 mb-2">Strategy & Planning</h4>
            {renderList(report.recommendedActions?.strategyPlanning)}
          </div>
          <div>
            <h4 className="font-semibold text-lg text-blue-600 mb-2">Market Development</h4>
            {renderList(report.recommendedActions?.marketDevelopment)}
          </div>
          <div>
            <h4 className="font-semibold text-lg text-blue-600 mb-2">Operations & Quality</h4>
            {renderList(report.recommendedActions?.operationsQuality)}
          </div>
          <div>
            <h4 className="font-semibold text-lg text-blue-600 mb-2">Financial & Compliance</h4>
            {renderList(report.recommendedActions?.financialCompliance)}
          </div>
          <div>
            <h4 className="font-semibold text-lg text-blue-600 mb-2">Digital & Innovation</h4>
            {renderList(report.recommendedActions?.digitalInnovation)}
          </div>
        </div>
      )}

      {renderSection(
        '6. Regional Insights',
        <p>{report.regionalGuidance}</p>
      )}

      {renderSection(
        '7. Country Notes',
        <p>{report.countryContext}</p>
      )}

      {renderSection(
        '8. Next Steps',
        <p className="italic text-gray-600">{report.nextSteps}</p>
      )}

      <div className="mt-8 text-center sticky bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-lg rounded-t-lg md:rounded-lg">
        <button
          onClick={onRestart}
          className="px-8 py-4 rounded-lg text-xl font-semibold bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200 shadow-md"
        >
          Restart Assessment
        </button>
      </div>
    </div>
  );
};

export default ReportDisplay;
