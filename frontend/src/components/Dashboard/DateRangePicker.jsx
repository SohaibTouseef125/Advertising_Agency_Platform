import { useState } from 'react';
import { CalendarIcon } from '@heroicons/react/24/outline';
import { format, subDays } from 'date-fns';

const presets = [
  { label: 'Last 7 days', value: '7d', days: 7 },
  { label: 'Last 30 days', value: '30d', days: 30 },
  { label: 'Last 90 days', value: '90d', days: 90 },
];

export default function DateRangePicker({ value, onChange }) {
  const [showCustom, setShowCustom] = useState(false);
  const [customStart, setCustomStart] = useState(format(subDays(new Date(), 30), 'yyyy-MM-dd'));
  const [customEnd, setCustomEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  const handlePresetClick = (presetValue) => {
    onChange(presetValue);
    setShowCustom(false);
  };

  const handleCustomApply = () => {
    onChange({ type: 'custom', start: customStart, end: customEnd });
    setShowCustom(false);
  };

  const getCurrentLabel = () => {
    if (typeof value === 'string') {
      const preset = presets.find((p) => p.value === value);
      return preset?.label || value;
    }
    if (value?.type === 'custom') {
      return `${format(new Date(value.start), 'MMM dd')} - ${format(new Date(value.end), 'MMM dd, yyyy')}`;
    }
    return value;
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowCustom(!showCustom)}
        className="btn-secondary flex items-center space-x-2"
      >
        <CalendarIcon className="w-5 h-5" />
        <span>{getCurrentLabel()}</span>
      </button>

      {showCustom && (
        <div className="absolute right-0 mt-2 w-72 glass-card p-4 z-50">
          <h4 className="text-sm font-semibold text-surface-900 dark:text-surface-100 mb-3">
            Date Range
          </h4>

          {/* Presets */}
          <div className="space-y-2 mb-4">
            {presets.map((preset) => (
              <button
                key={preset.value}
                onClick={() => handlePresetClick(preset.value)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  value === preset.value
                    ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 font-medium'
                    : 'text-surface-700 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-700'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Custom Date */}
          <div className="pt-4 border-t border-surface-200 dark:border-surface-700">
            <p className="text-xs font-medium text-surface-600 dark:text-surface-400 mb-2">
              Custom Range
            </p>
            <div className="space-y-2">
              <div>
                <label className="block text-xs text-surface-500 dark:text-surface-400 mb-1">
                  Start Date
                </label>
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="input-field text-sm py-2"
                />
              </div>
              <div>
                <label className="block text-xs text-surface-500 dark:text-surface-400 mb-1">
                  End Date
                </label>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="input-field text-sm py-2"
                />
              </div>
              <button
                onClick={handleCustomApply}
                className="btn-primary w-full text-sm py-2 mt-2"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
