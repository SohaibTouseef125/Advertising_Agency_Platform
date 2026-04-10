import { motion, AnimatePresence } from 'framer-motion';
import { useNotification } from '../../context/NotificationContext';
import { formatDistanceToNow } from 'date-fns';
import {
  BellIcon,
  CheckIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
} from '@heroicons/react/24/outline';

export default function NotificationCenter({ onClose }) {
  const { alerts, unreadCount, markAsRead, markAllAsRead } = useNotification();

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />;
      case 'high':
        return <ExclamationTriangleIcon className="w-5 h-5 text-orange-500" />;
      case 'medium':
        return <InformationCircleIcon className="w-5 h-5 text-yellow-500" />;
      default:
        return <InformationCircleIcon className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-white dark:bg-surface-800 rounded-2xl shadow-large border border-surface-200 dark:border-surface-700 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-surface-200 dark:border-surface-700">
        <div className="flex items-center space-x-2">
          <BellIcon className="w-5 h-5 text-surface-600 dark:text-surface-400" />
          <h3 className="font-semibold text-surface-900 dark:text-surface-100">Notifications</h3>
          {unreadCount > 0 && (
            <span className="px-2 py-0.5 text-xs font-medium bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-full">
              {unreadCount} new
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-1 hover:bg-surface-100 dark:hover:bg-surface-700 rounded-lg transition-colors"
        >
          <CheckIcon className="w-4 h-4 text-surface-500" />
        </button>
      </div>

      {/* Mark all as read */}
      {unreadCount > 0 && (
        <button
          onClick={markAllAsRead}
          className="w-full px-4 py-2 text-sm text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors flex items-center justify-center space-x-1"
        >
          <CheckCircleIcon className="w-4 h-4" />
          <span>Mark all as read</span>
        </button>
      )}

      {/* Alerts List */}
      <div className="max-h-96 overflow-y-auto">
        <AnimatePresence>
          {alerts.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <BellIcon className="w-12 h-12 mx-auto text-surface-300 dark:text-surface-600 mb-2" />
              <p className="text-sm text-surface-500 dark:text-surface-400">No notifications yet</p>
            </div>
          ) : (
            alerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => markAsRead(alert.id)}
                className={`px-4 py-3 border-b border-surface-100 dark:border-surface-700/50 hover:bg-surface-50 dark:hover:bg-surface-700/30 cursor-pointer transition-colors
                  ${!alert.is_read ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''}`}
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-0.5">
                    {getSeverityIcon(alert.severity)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <p className="text-sm font-medium text-surface-900 dark:text-surface-100 truncate">
                        {alert.title}
                      </p>
                      {!alert.is_read && (
                        <span className="w-2 h-2 bg-primary-500 rounded-full flex-shrink-0 mt-1.5 ml-2"></span>
                      )}
                    </div>
                    <p className="text-sm text-surface-600 dark:text-surface-400 mt-0.5">
                      {alert.message}
                    </p>
                    {alert.campaign_name && (
                      <p className="text-xs text-surface-500 dark:text-surface-500 mt-1">
                        Campaign: {alert.campaign_name}
                      </p>
                    )}
                    <p className="text-xs text-surface-400 dark:text-surface-500 mt-1">
                      {formatDistanceToNow(new Date(alert.created_at), { addSuffix: true })}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
