import { useState } from 'react';
import { PlusIcon, XMarkIcon } from '@heroicons/react/24/outline';

export default function Step3Preferences({ data, onChange }) {
  const [doInput, setDoInput] = useState('');
  const [dontInput, setDontInput] = useState('');

  const tones = [
    'Professional',
    'Casual',
    'Humorous',
    'Inspirational',
    'Educational',
    'Urgent',
    'Friendly',
    'Authoritative',
  ];

  const addDo = () => {
    if (doInput.trim()) {
      onChange({ dos: [...(data.dos || []), doInput.trim()] });
      setDoInput('');
    }
  };

  const removeDo = (index) => {
    onChange({ dos: data.dos.filter((_, i) => i !== index) });
  };

  const addDont = () => {
    if (dontInput.trim()) {
      onChange({ donts: [...(data.donts || []), dontInput.trim()] });
      setDontInput('');
    }
  };

  const removeDont = (index) => {
    onChange({ donts: data.donts.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-4">
          Creative Preferences
        </h2>
        <p className="text-surface-600 dark:text-surface-400">
          Guide the creative direction and brand guidelines
        </p>
      </div>

      <div className="space-y-6">
        {/* Tone */}
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Tone of Voice
          </label>
          <div className="flex flex-wrap gap-2">
            {tones.map((tone) => (
              <button
                key={tone}
                onClick={() => onChange({ tone })}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  data.tone === tone
                    ? 'bg-primary-600 text-white'
                    : 'bg-surface-100 dark:bg-surface-700 text-surface-700 dark:text-surface-300 hover:bg-surface-200 dark:hover:bg-surface-600'
                }`}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>

        {/* Imagery */}
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Imagery Preferences
          </label>
          <textarea
            value={data.imagery}
            onChange={(e) => onChange({ imagery: e.target.value })}
            className="input-field"
            rows={3}
            placeholder="e.g., Authentic lifestyle photos, product-focused imagery, diverse representations"
          />
        </div>

        {/* Colors */}
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Brand Colors
          </label>
          <input
            type="text"
            value={data.colors}
            onChange={(e) => onChange({ colors: e.target.value })}
            className="input-field"
            placeholder="e.g., Blue (#0052CC), White, Gray"
          />
        </div>

        {/* Do's */}
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Do's
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              value={doInput}
              onChange={(e) => setDoInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addDo())}
              className="input-field flex-1"
              placeholder="Add a 'do' and press Enter"
            />
            <button type="button" onClick={addDo} className="btn-secondary px-4">
              <PlusIcon className="w-5 h-5" />
            </button>
          </div>
          {data.dos && data.dos.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {data.dos.map((item, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg bg-green-100 dark:bg-green-900/30 text-sm text-green-800 dark:text-green-400"
                >
                  ✓ {item}
                  <button onClick={() => removeDo(index)} className="ml-2 hover:text-red-500">
                    <XMarkIcon className="w-4 h-4" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Don'ts */}
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Don'ts
          </label>
          <div className="flex space-x-2">
            <input
              type="text"
              value={dontInput}
              onChange={(e) => setDontInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addDont())}
              className="input-field flex-1"
              placeholder="Add a 'don't' and press Enter"
            />
            <button type="button" onClick={addDont} className="btn-secondary px-4">
              <PlusIcon className="w-5 h-5" />
            </button>
          </div>
          {data.donts && data.donts.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {data.donts.map((item, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1.5 rounded-lg bg-red-100 dark:bg-red-900/30 text-sm text-red-800 dark:text-red-400"
                >
                  ✕ {item}
                  <button onClick={() => removeDont(index)} className="ml-2 hover:text-red-600">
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
