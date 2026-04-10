import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { SunIcon, MoonIcon, BellIcon, KeyIcon, UserCircleIcon } from '@heroicons/react/24/outline';

export default function Settings() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-surface-900 dark:text-surface-100">
          Settings
        </h1>
        <p className="text-surface-600 dark:text-surface-400 mt-1">
          Manage your account and application preferences
        </p>
      </div>

      {/* Profile Section */}
      <div className="glass-card p-6">
        <div className="flex items-center space-x-2 mb-6">
          <UserCircleIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
            Profile Settings
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
              Email
            </label>
            <input
              type="email"
              value={user?.email || 'demo@agency.com'}
              readOnly
              className="input-field bg-surface-100 dark:bg-surface-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
              Role
            </label>
            <input
              type="text"
              value={user?.role || 'admin'}
              readOnly
              className="input-field bg-surface-100 dark:bg-surface-700 capitalize"
            />
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-surface-200 dark:border-surface-700">
          <button className="btn-primary">
            <KeyIcon className="w-5 h-5 mr-2" />
            Change Password
          </button>
        </div>
      </div>

      {/* Appearance */}
      <div className="glass-card p-6">
        <div className="flex items-center space-x-2 mb-6">
          {isDark ? (
            <MoonIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          ) : (
            <SunIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          )}
          <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
            Appearance
          </h2>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-surface-900 dark:text-surface-100">
              Dark Mode
            </p>
            <p className="text-sm text-surface-600 dark:text-surface-400">
              Toggle between light and dark theme
            </p>
          </div>
          <button
            onClick={toggleTheme}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              isDark ? 'bg-primary-600' : 'bg-surface-300'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                isDark ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card p-6">
        <div className="flex items-center space-x-2 mb-6">
          <BellIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
          <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
            Notifications
          </h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-surface-900 dark:text-surface-100">
                Campaign Alerts
              </p>
              <p className="text-sm text-surface-600 dark:text-surface-400">
                Get notified about campaign performance
              </p>
            </div>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-600">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-surface-900 dark:text-surface-100">
                Budget Alerts
              </p>
              <p className="text-sm text-surface-600 dark:text-surface-400">
                Alert when campaigns exceed budget thresholds
              </p>
            </div>
            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-primary-600">
              <span className="inline-block h-4 w-4 transform rounded-full bg-white translate-x-6" />
            </button>
          </div>
        </div>
      </div>

      {/* API Configuration */}
      <div className="glass-card p-6">
        <h2 className="text-lg font-semibold text-surface-900 dark:text-surface-100 mb-6">
          API Configuration
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
              Backend API URL
            </label>
            <input
              type="text"
              value={import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}
              readOnly
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
              AI Microservice URL
            </label>
            <input
              type="text"
              value={import.meta.env.VITE_AI_MICROSERVICE_URL || 'http://localhost:5001'}
              readOnly
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-2">
              WebSocket URL
            </label>
            <input
              type="text"
              value={import.meta.env.VITE_WS_URL || 'http://localhost:5002'}
              readOnly
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="glass-card p-6 border-2 border-red-200 dark:border-red-900/50">
        <h2 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-4">
          Danger Zone
        </h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-surface-900 dark:text-surface-100">
              Logout
            </p>
            <p className="text-sm text-surface-600 dark:text-surface-400">
              Sign out of your account
            </p>
          </div>
          <button onClick={logout} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
