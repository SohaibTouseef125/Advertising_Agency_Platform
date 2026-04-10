import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { format, parseISO } from 'date-fns';

export default function PerformanceChart({ data, dateRange }) {
  const chartData = useMemo(() => {
    // Filter data based on date range
    const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : 90;
    return data.slice(-days);
  }, [data, dateRange]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-surface-800 p-4 rounded-xl shadow-medium border border-surface-200 dark:border-surface-700">
          <p className="text-sm font-medium text-surface-900 dark:text-surface-100 mb-2">
            {format(parseISO(label), 'MMM dd, yyyy')}
          </p>
          <div className="space-y-1">
            <p className="text-sm">
              <span className="text-blue-600 dark:text-blue-400 font-medium">Impressions:</span>
              <span className="ml-2 text-surface-700 dark:text-surface-300">
                {payload[0]?.value?.toLocaleString()}
              </span>
            </p>
            <p className="text-sm">
              <span className="text-green-600 dark:text-green-400 font-medium">Clicks:</span>
              <span className="ml-2 text-surface-700 dark:text-surface-300">
                {payload[1]?.value?.toLocaleString()}
              </span>
            </p>
            <p className="text-sm">
              <span className="text-purple-600 dark:text-purple-400 font-medium">Conversions:</span>
              <span className="ml-2 text-surface-700 dark:text-surface-300">
                {payload[2]?.value?.toLocaleString()}
              </span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
            Performance Trend
          </h3>
          <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">
            Campaign metrics over time
          </p>
        </div>
      </div>

      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e5e7eb"
              className="dark:stroke-surface-700/50"
            />
            <XAxis
              dataKey="date"
              tickFormatter={(date) => format(parseISO(date), 'MMM dd')}
              stroke="#9ca3af"
              className="dark:stroke-surface-500"
              tick={{ fontSize: 12 }}
            />
            <YAxis
              stroke="#9ca3af"
              className="dark:stroke-surface-500"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => (value / 1000).toFixed(0) + 'k'}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }}
            />
            <Line
              type="monotone"
              dataKey="impressions"
              stroke="#3b82f6"
              strokeWidth={2}
              dot={false}
              name="Impressions"
              animationDuration={1000}
            />
            <Line
              type="monotone"
              dataKey="clicks"
              stroke="#10b981"
              strokeWidth={2}
              dot={false}
              name="Clicks"
              animationDuration={1000}
            />
            <Line
              type="monotone"
              dataKey="conversions"
              stroke="#8b5cf6"
              strokeWidth={2}
              dot={false}
              name="Conversions"
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
