import { motion } from 'framer-motion';
import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';

export default function KPICard({ title, value, format = 'number', trend, icon }) {
  const formatValue = (val) => {
    switch (format) {
      case 'currency':
        return `$${val.toLocaleString()}`;
      case 'percent':
        return `${val.toFixed(2)}%`;
      case 'roas':
        return `${val.toFixed(2)}x`;
      default:
        return val.toLocaleString();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="kpi-card group"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-surface-600 dark:text-surface-400">
            {title}
          </p>
          <p className="mt-2 text-2xl lg:text-3xl font-bold text-surface-900 dark:text-surface-100">
            {formatValue(value)}
          </p>
          {trend !== undefined && (
            <div className={`flex items-center mt-2 text-sm ${
              trend >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
            }`}>
              {trend >= 0 ? (
                <ArrowUpIcon className="w-4 h-4 mr-1" />
              ) : (
                <ArrowDownIcon className="w-4 h-4 mr-1" />
              )}
              <span className="font-medium">{Math.abs(trend)}%</span>
              <span className="ml-1 text-surface-500 dark:text-surface-400">vs last period</span>
            </div>
          )}
        </div>
        <div className="text-3xl opacity-60 group-hover:opacity-100 transition-opacity">
          {icon}
        </div>
      </div>
    </motion.div>
  );
}
