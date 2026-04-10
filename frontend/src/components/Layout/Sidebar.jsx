import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bars3Icon,
  XMarkIcon,
  HomeIcon,
  MegaphoneIcon,
  DocumentTextIcon,
  Cog6ToothIcon,
  BuildingOfficeIcon,
} from '@heroicons/react/24/outline';

const navigation = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Campaigns', href: '/campaigns', icon: MegaphoneIcon },
  { name: 'Creative Brief', href: '/creative-brief', icon: DocumentTextIcon },
  { name: 'Settings', href: '/settings', icon: Cog6ToothIcon },
];

export default function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 rounded-lg bg-white dark:bg-surface-800 shadow-soft hover:shadow-medium transition-shadow"
        >
          <Bars3Icon className="w-6 h-6 text-surface-600 dark:text-surface-400" />
        </button>
      </div>

      {/* Backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 transform lg:transform-none transition-transform duration-200 ease-in-out
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
      >
        <div className="flex flex-col h-full bg-white dark:bg-surface-800 border-r border-surface-200 dark:border-surface-700">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-6 border-b border-surface-200 dark:border-surface-700">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <MegaphoneIcon className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                AdVision
              </span>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1 rounded-md hover:bg-surface-100 dark:hover:bg-surface-700"
            >
              <XMarkIcon className="w-5 h-5 text-surface-500" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                    ${
                      isActive
                        ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400'
                        : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700/50'
                    }`}
                >
                  <item.icon className={`w-5 h-5 mr-3 ${isActive ? 'text-primary-600 dark:text-primary-400' : ''}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Client List */}
          <div className="px-4 py-4 border-t border-surface-200 dark:border-surface-700">
            <h3 className="px-3 text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wider mb-2">
              Active Clients
            </h3>
            <div className="space-y-1">
              {['Lumiere Skincare', 'TechFlow Analytics', 'GreenPlate Meals'].map((client) => (
                <div
                  key={client}
                  className="flex items-center px-3 py-2 text-sm text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-700/50 rounded-lg cursor-pointer transition-colors"
                >
                  <BuildingOfficeIcon className="w-4 h-4 mr-2" />
                  <span className="truncate">{client}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
