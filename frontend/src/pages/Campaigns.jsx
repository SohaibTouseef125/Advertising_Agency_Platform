import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { campaignsAPI } from '../services/api';
import CampaignTable from '../components/Dashboard/CampaignTable';
import useDebounce from '../hooks/useDebounce';

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(null);
  const debouncedSearch = useDebounce(searchTerm, 300);

  useEffect(() => {
    loadCampaigns();
  }, []);

  const loadCampaigns = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await campaignsAPI.getAll({ limit: 100 });
      
      if (response.data.success) {
        setCampaigns(response.data.data.campaigns);
      }
    } catch (err) {
      console.error('Error loading campaigns:', err);
      setError('Failed to load campaigns. Make sure backend is running.');
      
      // Fallback to mock
      try {
        const mockRes = await fetch('/data/mock-data.json');
        const mockData = await mockRes.json();
        setCampaigns(mockData.campaigns);
      } catch (e) {
        setError('Failed to load any data.');
      }
    } finally {
      setLoading(false);
    }
  };

  const filteredCampaigns = useMemo(() => {
    if (!debouncedSearch) return campaigns;

    const term = debouncedSearch.toLowerCase();
    return campaigns.filter(
      c =>
        c.name?.toLowerCase().includes(term) ||
        c.client?.toLowerCase().includes(term) ||
        c.client_name?.toLowerCase().includes(term) ||
        c.status?.toLowerCase().includes(term)
    );
  }, [campaigns, debouncedSearch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl lg:text-3xl font-bold text-surface-900 dark:text-surface-100">
          Campaigns
        </h1>
        <p className="text-surface-600 dark:text-surface-400 mt-1">
          Manage and monitor all your campaigns ({campaigns.length} total)
        </p>
      </div>

      {/* Search */}
      <div className="glass-card p-4">
        <input
          type="text"
          placeholder="Search campaigns by name, client, or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field max-w-md"
        />
        {debouncedSearch && (
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-2">
            Showing {filteredCampaigns.length} results for "{debouncedSearch}"
          </p>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="glass-card p-4 border-l-4 border-yellow-500">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            ⚠️ {error}
          </p>
        </div>
      )}

      {/* Campaign Table */}
      {filteredCampaigns.length > 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <CampaignTable campaigns={filteredCampaigns} />
        </motion.div>
      ) : (
        <div className="glass-card p-12 text-center">
          <p className="text-surface-500 dark:text-surface-400">
            No campaigns found
          </p>
        </div>
      )}
    </div>
  );
}
