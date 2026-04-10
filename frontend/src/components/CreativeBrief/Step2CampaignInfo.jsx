export default function Step2CampaignInfo({ data, onChange, errors }) {
  const objectives = [
    'Brand Awareness',
    'Lead Generation',
    'Conversions',
    'Product Launch',
    'Customer Retention',
    'Website Traffic',
    'Engagement',
    'Sales',
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-4">
          Campaign Information
        </h2>
        <p className="text-surface-600 dark:text-surface-400">
          Define your campaign goals and target audience
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Campaign Objective *
          </label>
          <select
            value={data.objective}
            onChange={(e) => onChange({ objective: e.target.value })}
            className={`input-field ${errors.objective ? 'border-red-500' : ''}`}
          >
            <option value="">Select an objective</option>
            {objectives.map((obj) => (
              <option key={obj} value={obj}>
                {obj}
              </option>
            ))}
          </select>
          {errors.objective && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.objective}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Target Audience *
          </label>
          <textarea
            value={data.targetAudience}
            onChange={(e) => onChange({ targetAudience: e.target.value })}
            className={`input-field ${errors.targetAudience ? 'border-red-500' : ''}`}
            rows={4}
            placeholder="Describe your target audience (demographics, interests, behaviors, etc.)"
          />
          {errors.targetAudience && (
            <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.targetAudience}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
            Budget ($)
          </label>
          <input
            type="number"
            value={data.budget}
            onChange={(e) => onChange({ budget: e.target.value })}
            className="input-field"
            placeholder="e.g., 50000"
            min="0"
          />
          {data.budget && (
            <p className="mt-1 text-sm text-surface-500 dark:text-surface-400">
              Budget: ${parseInt(data.budget).toLocaleString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
