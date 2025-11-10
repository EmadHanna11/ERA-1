import React, { useState, useEffect, useCallback } from 'react';
import { AssessmentQuestion, Answer, CompanyInfo, MainProductCategory, ExportDestinationRegion, ReportContent } from './types';
import { ASSESSMENT_QUESTIONS } from './constants';
import AssessmentStep from './components/AssessmentStep';
import CompanyInfoStep from './components/CompanyInfoStep';
import ReportDisplay from './components/ReportDisplay';
import Loader from './components/Loader';
import { generateReadinessReport } from './services/geminiService';

type AppStep = 'intro' | 'assessment' | 'companyInfo' | 'generatingReport' | 'reportDisplay';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    companyName: '',
    mainProductCategory: '',
    countryOfOperation: '',
    targetExportDestination: '',
  });
  const [report, setReport] = useState<ReportContent | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const totalQuestions = ASSESSMENT_QUESTIONS.length;

  const handleStartAssessment = useCallback(() => {
    setCurrentStep('assessment');
  }, []);

  const handleAnswer = useCallback((questionId: string, selectedOption: { text: string; score: number }) => {
    setAnswers((prevAnswers) => {
      const existingAnswerIndex = prevAnswers.findIndex((ans) => ans.questionId === questionId);
      if (existingAnswerIndex > -1) {
        const newAnswers = [...prevAnswers];
        newAnswers[existingAnswerIndex] = { questionId, selectedOption };
        return newAnswers;
      }
      return [...prevAnswers, { questionId, selectedOption }];
    });
  }, []);

  const handleNextQuestion = useCallback(() => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    } else {
      setCurrentStep('companyInfo');
    }
  }, [currentQuestionIndex, totalQuestions]);

  const handlePreviousStep = useCallback(() => {
    if (currentStep === 'assessment' && currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prevIndex) => prevIndex - 1);
    } else if (currentStep === 'companyInfo') {
      setCurrentStep('assessment');
      setCurrentQuestionIndex(totalQuestions - 1); // Go back to the last assessment question
    } else if (currentStep === 'assessment' && currentQuestionIndex === 0) {
      setCurrentStep('intro');
    }
  }, [currentStep, currentQuestionIndex, totalQuestions]);

  const handleCompanyInfoChange = useCallback((info: Partial<CompanyInfo>) => {
    setCompanyInfo((prevInfo) => ({ ...prevInfo, ...info }));
  }, []);

  const handleSubmitAssessment = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setCurrentStep('generatingReport');

    const totalScore = answers.reduce((sum, answer) => sum + answer.selectedOption.score, 0);

    try {
      const generatedReport = await generateReadinessReport({
        assessmentAnswers: answers,
        companyInfo,
        totalScore,
      });
      setReport(generatedReport);
      setCurrentStep('reportDisplay');
    } catch (err) {
      console.error("Failed to generate report:", err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
      setCurrentStep('companyInfo'); // Go back to company info to allow retry
    } finally {
      setIsLoading(false);
    }
  }, [answers, companyInfo]);

  const handleRestart = useCallback(() => {
    setCurrentStep('intro');
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setCompanyInfo({
      companyName: '',
      mainProductCategory: '',
      countryOfOperation: '',
      targetExportDestination: '',
    });
    setReport(null);
    setIsLoading(false);
    setError(null);
  }, []);

  useEffect(() => {
    // Scroll to top when step changes
    window.scrollTo(0, 0);
  }, [currentStep, currentQuestionIndex]);


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-10 px-4 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="text-5xl font-extrabold text-blue-900 leading-tight">
          Export & Growth Readiness Assessment
        </h1>
        <p className="mt-3 text-xl text-blue-700 max-w-2xl mx-auto">
          Your expert guide to assessing SME export potential and strategic growth.
        </p>
      </header>

      <main className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl p-6 sm:p-8 md:p-10 border border-blue-200">
        {currentStep === 'intro' && (
          <div className="text-center py-10">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">
              Welcome to Your Export & Growth Readiness Journey!
            </h2>
            <p className="text-lg text-gray-700 mb-8 max-w-prose mx-auto">
              As an expert export development consultant and business growth strategist, I'm here to guide you
              through a comprehensive assessment of your small or medium enterprise (SME). This process will help
              us understand your current capabilities and potential for international expansion.
              At the end, you'll receive a customized Export & Growth Readiness Report and Action Plan
              designed to unlock your global potential.
            </p>
            <button
              onClick={handleStartAssessment}
              className="px-10 py-4 bg-blue-600 text-white font-semibold text-xl rounded-lg shadow-lg hover:bg-blue-700 transition-colors duration-300 transform hover:scale-105"
            >
              Start Assessment
            </button>
          </div>
        )}

        {currentStep === 'assessment' && (
          <AssessmentStep
            question={ASSESSMENT_QUESTIONS[currentQuestionIndex]}
            currentQuestionIndex={currentQuestionIndex}
            totalQuestions={totalQuestions}
            selectedAnswer={answers.find((ans) => ans.questionId === ASSESSMENT_QUESTIONS[currentQuestionIndex].id)}
            onAnswer={handleAnswer}
            onNext={handleNextQuestion}
            onBack={handlePreviousStep}
            isLastQuestion={currentQuestionIndex === totalQuestions - 1}
          />
        )}

        {currentStep === 'companyInfo' && (
          <CompanyInfoStep
            companyInfo={companyInfo}
            onCompanyInfoChange={handleCompanyInfoChange}
            onNext={handleSubmitAssessment}
            onBack={handlePreviousStep}
          />
        )}

        {currentStep === 'generatingReport' && (
          <Loader message="Analyzing your data and generating your personalized report... This might take a moment." />
        )}

        {currentStep === 'reportDisplay' && report && (
          <ReportDisplay report={report} companyInfo={companyInfo} onRestart={handleRestart} />
        )}

        {error && currentStep !== 'generatingReport' && (
          <div className="mt-8 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md text-center">
            <p className="font-bold">Error:</p>
            <p>{error}</p>
            {currentStep === 'companyInfo' && (
              <button
                onClick={handleSubmitAssessment}
                className="mt-4 px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
              >
                Retry Generating Report
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default App;