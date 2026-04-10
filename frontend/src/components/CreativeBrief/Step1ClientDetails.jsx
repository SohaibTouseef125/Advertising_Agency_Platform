import { useState } from 'react';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function Step1ClientDetails({ data, onChange, errors }) {
  const [competitorInput, setCompetitorInput] = useState('');

  const addCompetitor = () => {
    if (competitorInput.trim()) {
      onChange({ competitors: [...(data.competitors || []), competitorInput.trim()] });
      setCompetitorInput('');
    }
  };

  const removeCompetitor = (index) => {
    onChange({ competitors: data.competitors.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-4">
          Client Details
        </h2>
        <p className="text-surface-600 dark:text-surface-400">
          Tell us about the client and their business
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Client Name *
          </label>
          <input
            type="text"
            value={data.clientName}
            onChange={(e) => onChange({ clientName: e.target.value })}
            className={`input-field ${errors.clientName ? 'border-red-500' : ''}`}
            placeholder="e.g., Acme Corporation"
          />
          {errors.clientName && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.clientName}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Industry *
          </label>
          <input
            type="text"
            value={data.industry}
            onChange={(e) => onChange({ industry: e.target.value })}
            className={`input-field ${errors.industry ? 'border-red-500' : ''}`}
            placeholder="e.g., Technology, Healthcare, Retail"
          />
          {errors.industry && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.industry}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Website
          </label>
          <input
            type="url"
            value={data.website}
            onChange={(e) => onChange({ website: e.target.value })}
            className="input-field"
            placeholder="https://example.com"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Competitors
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              value={competitorInput}
              onChange={(e) => setCompetitorInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addCompetitor())}
              className="input-field flex-1"
              placeholder="Add a competitor and press Enter"
            />
            <button
              type="button"
              onClick={addCompetitor}
              className="btn-secondary px-4"
            >
              <PlusIcon className="w-5 h-5" />
            </button>
          </div>

          {data.competitors && data.competitors.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {data.competitors.map((competitor, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg bg-surface-100 dark:bg-surface-700 text-sm text-surface-700 dark:text-surface-300"
                >
                  {competitor}
                  <button
                    onClick={() => removeCompetitor(index)}
                    className="ml-2 hover:text-red-500 transition-colors"
                  >
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
