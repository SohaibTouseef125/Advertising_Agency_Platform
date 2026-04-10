import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { SunIcon, MoonIcon, BellIcon } from '@heroicons/react/24/outline';
import NotificationCenter from './NotificationCenter';
import { useState } from 'react';

export default function Header() {
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAuth();
  const { unreadCount } = useNotification();
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-surface-800/80 backdrop-blur-lg border-b border-surface-200 dark:border-surface-700">
      <div className="flex items-center justify-between h-full px-6 lg:px-8">
        {/* Left side - Page title could go here */}
        <div className="flex-1" />

        {/* Right side - Actions */}
        <div className="flex items-center space-x-3">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <SunIcon className="w-5 h-5 text-surface-600 dark:text-surface-400" />
            ) : (
              <MoonIcon className="w-5 h-5 text-surface-600 dark:text-surface-400" />
            )}
          </button>

          {/* Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors"
              aria-label="Notifications"
            >
              <BellIcon className="w-5 h-5 text-surface-600 dark:text-surface-400" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center min-w-[20px] h-5 px-1">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96">
                <NotificationCenter onClose={() => setShowNotifications(false)} />
              </div>
            )}
          </div>

          {/* User Avatar */}
          <div className="flex items-center space-x-3 pl-3 border-l border-surface-200 dark:border-surface-700">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-semibold text-sm">
              {user?.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-surface-900 dark:text-surface-100">
                {user?.email || 'User'}
              </p>
              <p className="text-xs text-surface-500 dark:text-surface-400 capitalize">
                {user?.role || 'user'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
