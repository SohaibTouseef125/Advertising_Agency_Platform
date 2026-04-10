import { SparklesIcon } from '@heroicons/react/24/outline';

export default function Step4Review({ data, onGenerate, isGenerating }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-surface-900 dark:text-surface-100 mb-4">
          Review & Submit
        </h2>
        <p className="text-surface-600 dark:text-surface-400">
          Review your inputs and generate the AI-powered creative brief
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
          <h3 className="text-sm font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3">
            Client Information
          </h3>
          <dl className="space-y-2">
            <div>
              <dt className="text-sm text-surface-600 dark:text-surface-400">Client Name</dt>
              <dd className="text-sm font-medium text-surface-900 dark:text-surface-100">
                {data.clientName}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-surface-600 dark:text-surface-400">Industry</dt>
              <dd className="text-sm font-medium text-surface-900 dark:text-surface-100">
                {data.industry}
              </dd>
            </div>
            {data.website && (
              <div>
                <dt className="text-sm text-surface-600 dark:text-surface-400">Website</dt>
                <dd className="text-sm font-medium text-surface-900 dark:text-surface-100">
                  {data.website}
                </dd>
              </div>
            )}
            {data.competitors && data.competitors.length > 0 && (
              <div>
                <dt className="text-sm text-surface-600 dark:text-surface-400">Competitors</dt>
                <dd className="text-sm text-surface-900 dark:text-surface-100">
                  {data.competitors.join(', ')}
                </dd>
              </div>
            )}
          </dl>
        </div>

        <div className="p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl">
          <h3 className="text-sm font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3">
            Campaign Details
          </h3>
          <dl className="space-y-2">
            <div>
              <dt className="text-sm text-surface-600 dark:text-surface-400">Objective</dt>
              <dd className="text-sm font-medium text-surface-900 dark:text-surface-100">
                {data.objective}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-surface-600 dark:text-surface-400">Target Audience</dt>
              <dd className="text-sm text-surface-900 dark:text-surface-100">
                {data.targetAudience}
              </dd>
            </div>
            {data.budget && (
              <div>
                <dt className="text-sm text-surface-600 dark:text-surface-400">Budget</dt>
                <dd className="text-sm font-medium text-surface-900 dark:text-surface-100">
                  ${parseInt(data.budget).toLocaleString()}
                </dd>
              </div>
            )}
          </dl>
        </div>

        {data.tone && (
          <div className="p-4 bg-surface-50 dark:bg-surface-800/50 rounded-xl md:col-span-2">
            <h3 className="text-sm font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-3">
              Creative Direction
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <dt className="text-sm text-surface-600 dark:text-surface-400">Tone</dt>
                <dd className="text-sm font-medium text-surface-900 dark:text-surface-100">
                  {data.tone}
                </dd>
              </div>
              {data.colors && (
                <div>
                  <dt className="text-sm text-surface-600 dark:text-surface-400">Colors</dt>
                  <dd className="text-sm font-medium text-surface-900 dark:text-surface-100">
                    {data.colors}
                  </dd>
                </div>
              )}
              {data.dos && data.dos.length > 0 && (
                <div>
                  <dt className="text-sm text-surface-600 dark:text-surface-400">Do's</dt>
                  <dd className="text-sm text-surface-900 dark:text-surface-100">
                    {data.dos.join(', ')}
                  </dd>
                </div>
              )}
              {data.donts && data.donts.length > 0 && (
                <div>
                  <dt className="text-sm text-surface-600 dark:text-surface-400">Don'ts</dt>
                  <dd className="text-sm text-surface-900 dark:text-surface-100">
                    {data.donts.join(', ')}
                  </dd>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Generate Button */}
      <div className="flex justify-center pt-4">
        <button
          onClick={onGenerate}
          disabled={isGenerating}
          className="btn-primary px-8 py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <SparklesIcon className="w-5 h-5 mr-2" />
          {isGenerating ? 'Generating Brief...' : 'Generate AI Creative Brief'}
        </button>
      </div>
    </div>
  );
}
