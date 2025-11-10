import React from 'react';
import { AssessmentQuestion, Answer } from '../types';

interface AssessmentStepProps {
  question: AssessmentQuestion;
  currentQuestionIndex: number;
  totalQuestions: number;
  selectedAnswer: Answer | undefined;
  onAnswer: (questionId: string, option: { text: string; score: number }) => void;
  onNext: () => void;
  onBack: () => void;
  isLastQuestion: boolean;
}

const AssessmentStep: React.FC<AssessmentStepProps> = ({
  question,
  currentQuestionIndex,
  totalQuestions,
  selectedAnswer,
  onAnswer,
  onNext,
  onBack,
  isLastQuestion,
}) => {
  const handleOptionChange = (option: { text: string; score: number }) => {
    onAnswer(question.id, option);
  };

  const isOptionSelected = (optionText: string) => {
    return selectedAnswer?.selectedOption.text === optionText;
  };

  const isNextDisabled = !selectedAnswer;

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-6 text-blue-800 text-center md:text-left">
        Assessment Question {currentQuestionIndex + 1} of {totalQuestions}
      </h2>
      <div className="flex-grow bg-white p-6 rounded-lg shadow-md mb-6">
        <p className="text-xl font-semibold mb-6 text-gray-900">{question.question}</p>
        <div className="space-y-4">
          {question.options.map((option) => (
            <label
              key={option.text}
              className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-200
                ${isOptionSelected(option.text)
                  ? 'bg-blue-50 border-blue-600 ring-2 ring-blue-400'
                  : 'bg-white border-gray-300 hover:bg-gray-50'
                }`}
            >
              <input
                type="radio"
                name={`question-${question.id}`}
                value={option.text}
                checked={isOptionSelected(option.text)}
                onChange={() => handleOptionChange(option)}
                className="form-radio h-5 w-5 text-blue-600 focus:ring-blue-500 mr-3"
              />
              <span className="text-lg text-gray-800 flex-grow">{option.text}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="flex justify-between mt-auto p-4 bg-white border-t border-gray-200 rounded-b-lg sticky bottom-0 left-0 right-0 shadow-lg md:rounded-lg md:shadow-md">
        <button
          onClick={onBack}
          disabled={currentQuestionIndex === 0}
          className={`px-6 py-3 rounded-lg text-lg font-medium transition-colors duration-200
            ${currentQuestionIndex === 0
              ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
              : 'bg-gray-300 hover:bg-gray-400 text-gray-800'
            }`}
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={isNextDisabled}
          className={`px-6 py-3 rounded-lg text-lg font-medium transition-colors duration-200
            ${isNextDisabled
              ? 'bg-blue-200 text-blue-500 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
        >
          {isLastQuestion ? 'Proceed to Company Info' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default AssessmentStep;