import React, { useState } from 'react';
import { CompanyInfo, MainProductCategory, ExportDestinationRegion } from '../types';
import { PRODUCT_CATEGORIES, EXPORT_DESTINATION_REGIONS } from '../constants';

interface CompanyInfoStepProps {
  companyInfo: CompanyInfo;
  onCompanyInfoChange: (info: Partial<CompanyInfo>) => void;
  onNext: () => void;
  onBack: () => void;
}

const CompanyInfoStep: React.FC<CompanyInfoStepProps> = ({
  companyInfo,
  onCompanyInfoChange,
  onNext,
  onBack,
}) => {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!companyInfo.companyName.trim()) {
      newErrors.companyName = 'Company Name is required.';
    }
    if (!companyInfo.mainProductCategory) {
      newErrors.mainProductCategory = 'Main Product Category is required.';
    }
    if (companyInfo.mainProductCategory === MainProductCategory.OTHER && !companyInfo.otherProductCategory?.trim()) {
      newErrors.otherProductCategory = 'Please specify your product category.';
    }
    if (!companyInfo.countryOfOperation.trim()) {
      newErrors.countryOfOperation = 'Country of Operation is required.';
    }
    if (!companyInfo.targetExportDestination) {
      newErrors.targetExportDestination = 'Target Export Destination is required.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onNext();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    onCompanyInfoChange({ [name]: value });

    // Clear error for the field being changed
    setErrors(prev => ({ ...prev, [name]: '' }));

    // Special handling for 'Other (specify)' product category
    if (name === 'mainProductCategory' && value !== MainProductCategory.OTHER) {
      onCompanyInfoChange({ otherProductCategory: '' });
      setErrors(prev => ({ ...prev, otherProductCategory: '' }));
    }
  };

  return (
    <div className="flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-6 text-blue-800 text-center md:text-left">
        Step 3: Company Information
      </h2>
      <form onSubmit={handleSubmit} className="flex-grow bg-white p-6 rounded-lg shadow-md mb-6 space-y-5">
        <div>
          <label htmlFor="companyName" className="block text-gray-700 text-lg font-medium mb-2">
            Company Name
          </label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            value={companyInfo.companyName}
            onChange={handleChange}
            className={`w-full p-3 border rounded-lg text-lg focus:ring-blue-500 focus:border-blue-500 ${errors.companyName ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="e.g., Global Export Solutions Inc."
          />
          {errors.companyName && <p className="text-red-500 text-sm mt-1">{errors.companyName}</p>}
        </div>

        <div>
          <label htmlFor="mainProductCategory" className="block text-gray-700 text-lg font-medium mb-2">
            Main Product Category
          </label>
          <select
            id="mainProductCategory"
            name="mainProductCategory"
            value={companyInfo.mainProductCategory}
            onChange={handleChange}
            className={`w-full p-3 border rounded-lg text-lg focus:ring-blue-500 focus:border-blue-500 ${errors.mainProductCategory ? 'border-red-500' : 'border-gray-300'}`}
          >
            <option value="">Select a category</option>
            {PRODUCT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.mainProductCategory && <p className="text-red-500 text-sm mt-1">{errors.mainProductCategory}</p>}
        </div>

        {companyInfo.mainProductCategory === MainProductCategory.OTHER && (
          <div>
            <label htmlFor="otherProductCategory" className="block text-gray-700 text-lg font-medium mb-2">
              Please Specify Product Category
            </label>
            <input
              type="text"
              id="otherProductCategory"
              name="otherProductCategory"
              value={companyInfo.otherProductCategory || ''}
              onChange={handleChange}
              className={`w-full p-3 border rounded-lg text-lg focus:ring-blue-500 focus:border-blue-500 ${errors.otherProductCategory ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="e.g., Advanced Robotics Components"
            />
            {errors.otherProductCategory && <p className="text-red-500 text-sm mt-1">{errors.otherProductCategory}</p>}
          </div>
        )}

        <div>
          <label htmlFor="countryOfOperation" className="block text-gray-700 text-lg font-medium mb-2">
            Country of Operation
          </label>
          <input
            type="text"
            id="countryOfOperation"
            name="countryOfOperation"
            value={companyInfo.countryOfOperation}
            onChange={handleChange}
            className={`w-full p-3 border rounded-lg text-lg focus:ring-blue-500 focus:border-blue-500 ${errors.countryOfOperation ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="e.g., India"
          />
          {errors.countryOfOperation && <p className="text-red-500 text-sm mt-1">{errors.countryOfOperation}</p>}
        </div>

        <div>
          <label htmlFor="targetExportDestination" className="block text-gray-700 text-lg font-medium mb-2">
            Target Export Destination Region
          </label>
          <select
            id="targetExportDestination"
            name="targetExportDestination"
            value={companyInfo.targetExportDestination}
            onChange={handleChange}
            className={`w-full p-3 border rounded-lg text-lg focus:ring-blue-500 focus:border-blue-500 ${errors.targetExportDestination ? 'border-red-500' : 'border-gray-300'}`}
          >
            <option value="">Select a region</option>
            {EXPORT_DESTINATION_REGIONS.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
          {errors.targetExportDestination && <p className="text-red-500 text-sm mt-1">{errors.targetExportDestination}</p>}
        </div>

        <div className="flex justify-between mt-auto p-4 bg-white border-t border-gray-200 rounded-b-lg sticky bottom-0 left-0 right-0 shadow-lg md:rounded-lg md:shadow-md">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-3 rounded-lg text-lg font-medium bg-gray-300 hover:bg-gray-400 text-gray-800 transition-colors duration-200"
          >
            Previous
          </button>
          <button
            type="submit"
            className="px-6 py-3 rounded-lg text-lg font-medium bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200"
          >
            Generate Report
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyInfoStep;