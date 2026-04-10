import { useState, useMemo } from 'react';
import { format } from 'date-fns';
import {
  ChevronUpIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
} from '@heroicons/react/24/outline';

export default function CampaignTable({ campaigns }) {
  const [sortField, setSortField] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const filteredAndSorted = useMemo(() => {
    let result = [...campaigns];

    // Filter by status
    if (filterStatus !== 'all') {
      result = result.filter(c => c.status === filterStatus);
    }

    // Filter by search
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        c =>
          c.name.toLowerCase().includes(term) ||
          c.client.toLowerCase().includes(term)
      );
    }

    // Sort
    result.sort((a, b) => {
      let aVal = a[sortField];
      let bVal = b[sortField];

      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [campaigns, filterStatus, searchTerm, sortField, sortOrder]);

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <div className="w-4 h-4" />;
    return sortOrder === 'asc' ? (
      <ChevronUpIcon className="w-4 h-4 inline" />
    ) : (
      <ChevronDownIcon className="w-4 h-4 inline" />
    );
  };

  const StatusBadge = ({ status }) => (
    <span className={`status-badge ${status}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );

  const formatCurrency = (val) => `$${val.toLocaleString()}`;
  const formatNumber = (val) => val.toLocaleString();

  return (
    <div className="glass-card overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-surface-200 dark:border-surface-700">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div>
            <h3 className="text-lg font-semibold text-surface-900 dark:text-surface-100">
              Campaigns
            </h3>
            <p className="text-sm text-surface-600 dark:text-surface-400 mt-1">
              {filteredAndSorted.length} of {campaigns.length} campaigns
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            {/* Search */}
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
              <input
                type="text"
                placeholder="Search campaigns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full sm:w-64"
              />
            </div>

            {/* Status Filter */}
            <div className="relative">
              <FunnelIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-surface-400" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="input-field pl-10 w-full sm:w-40 appearance-none"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="draft">Draft</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="data-table">
          <thead>
            <tr>
              <th>
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 hover:text-surface-700 dark:hover:text-surface-300"
                >
                  <span>Campaign</span>
                  <SortIcon field="name" />
                </button>
              </th>
              <th>Client</th>
              <th>
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 hover:text-surface-700 dark:hover:text-surface-300"
                >
                  <span>Status</span>
                  <SortIcon field="status" />
                </button>
              </th>
              <th className="text-right">
                <button
                  onClick={() => handleSort('budget')}
                  className="flex items-center space-x-1 hover:text-surface-700 dark:hover:text-surface-300"
                >
                  <span>Budget</span>
                  <SortIcon field="budget" />
                </button>
              </th>
              <th className="text-right">
                <button
                  onClick={() => handleSort('spend')}
                  className="flex items-center space-x-1 hover:text-surface-700 dark:hover:text-surface-300"
                >
                  <span>Spend</span>
                  <SortIcon field="spend" />
                </button>
              </th>
              <th className="text-right hidden xl:table-cell">
                <button
                  onClick={() => handleSort('impressions')}
                  className="flex items-center space-x-1 hover:text-surface-700 dark:hover:text-surface-300"
                >
                  <span>Impressions</span>
                  <SortIcon field="impressions" />
                </button>
              </th>
              <th className="text-right hidden xl:table-cell">
                <button
                  onClick={() => handleSort('clicks')}
                  className="flex items-center space-x-1 hover:text-surface-700 dark:hover:text-surface-300"
                >
                  <span>Clicks</span>
                  <SortIcon field="clicks" />
                </button>
              </th>
              <th className="text-right">
                <button
                  onClick={() => handleSort('ctr')}
                  className="flex items-center space-x-1 hover:text-surface-700 dark:hover:text-surface-300"
                >
                  <span>CTR</span>
                  <SortIcon field="ctr" />
                </button>
              </th>
              <th className="text-right">
                <button
                  onClick={() => handleSort('roas')}
                  className="flex items-center space-x-1 hover:text-surface-700 dark:hover:text-surface-300"
                >
                  <span>ROAS</span>
                  <SortIcon field="roas" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSorted.map((campaign) => (
              <tr key={campaign.id}>
                <td>
                  <div>
                    <p className="font-medium text-surface-900 dark:text-surface-100">
                      {campaign.name}
                    </p>
                    {campaign.start_date && (
                      <p className="text-xs text-surface-500 dark:text-surface-400 mt-0.5">
                        {format(new Date(campaign.start_date), 'MMM dd, yyyy')}
                      </p>
                    )}
                  </div>
                </td>
                <td className="text-surface-700 dark:text-surface-300">
                  {campaign.client}
                </td>
                <td>
                  <StatusBadge status={campaign.status} />
                </td>
                <td className="text-right font-medium text-surface-900 dark:text-surface-100">
                  {formatCurrency(campaign.budget)}
                </td>
                <td className="text-right text-surface-700 dark:text-surface-300">
                  {formatCurrency(campaign.spend)}
                </td>
                <td className="text-right hidden xl:table-cell text-surface-700 dark:text-surface-300">
                  {formatNumber(campaign.impressions)}
                </td>
                <td className="text-right hidden xl:table-cell text-surface-700 dark:text-surface-300">
                  {formatNumber(campaign.clicks)}
                </td>
                <td className="text-right font-medium text-surface-900 dark:text-surface-100">
                  {campaign.ctr.toFixed(2)}%
                </td>
                <td className="text-right">
                  <span
                    className={`font-medium ${
                      campaign.roas >= 3
                        ? 'text-green-600 dark:text-green-400'
                        : campaign.roas >= 2
                        ? 'text-yellow-600 dark:text-yellow-400'
                        : 'text-red-600 dark:text-red-400'
                    }`}
                  >
                    {campaign.roas.toFixed(2)}x
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredAndSorted.length === 0 && (
          <div className="px-6 py-12 text-center">
            <p className="text-surface-500 dark:text-surface-400">
              No campaigns found matching your filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
