import { DocumentArrowDownIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline';
import { useState } from 'react';

export default function AIOutput({ output, onExportPDF }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(output.brief);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">AI-Generated Creative Brief</h3>
            <p className="text-sm text-primary-100 mt-1">
              Generated on {new Date(output.metadata.generatedAt).toLocaleString()}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white rounded-lg text-sm font-medium transition-colors flex items-center space-x-1"
            >
              <ClipboardDocumentIcon className="w-4 h-4" />
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
            <button
              onClick={onExportPDF}
              className="px-3 py-1.5 bg-white hover:bg-primary-50 text-primary-700 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1"
            >
              <DocumentArrowDownIcon className="w-4 h-4" />
              <span>Export PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="prose prose-surface dark:prose-invert max-w-none">
          <div className="whitespace-pre-wrap text-surface-700 dark:text-surface-300 leading-relaxed">
            {output.brief}
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="px-6 py-4 bg-surface-50 dark:bg-surface-800/50 border-t border-surface-200 dark:border-surface-700">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <span className="text-surface-500 dark:text-surface-400">Client:</span>
            <span className="ml-2 font-medium text-surface-900 dark:text-surface-100">
              {output.metadata.clientName}
            </span>
          </div>
          <div>
            <span className="text-surface-500 dark:text-surface-400">Industry:</span>
            <span className="ml-2 font-medium text-surface-900 dark:text-surface-100">
              {output.metadata.industry}
            </span>
          </div>
          <div>
            <span className="text-surface-500 dark:text-surface-400">Objective:</span>
            <span className="ml-2 font-medium text-surface-900 dark:text-surface-100">
              {output.metadata.objective}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
