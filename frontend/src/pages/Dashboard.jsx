import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { campaignsAPI, performanceAPI } from '../services/api';
import KPICard from '../components/Dashboard/KPICard';
import PerformanceChart from '../components/Dashboard/PerformanceChart';
import CampaignTable from '../components/Dashboard/CampaignTable';
import DateRangePicker from '../components/Dashboard/DateRangePicker';

export default function Dashboard() {
  const [campaigns, setCampaigns] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dateRange, setDateRange] = useState('30d');
  const [useMockData, setUseMockData] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Try to fetch from real API
      const [campaignsRes] = await Promise.all([
        campaignsAPI.getAll({ limit: 50 }).catch(() => null),
      ]);

      if (campaignsRes?.data?.success && campaignsRes.data.data.campaigns.length > 0) {
        // Real API data
        setCampaigns(campaignsRes.data.data.campaigns);
        setUseMockData(false);
      } else {
        // Fallback to mock data if API not available
        console.log('API not available, using demo data');
        setUseMockData(true);
        const mockRes = await fetch('/data/mock-data.json');
        const mockData = await mockRes.json();
        setCampaigns(mockData.campaigns);
        setTrendData(mockData.performance_trend);
      }
    } catch (err) {
      console.error('Error loading data:', err);
      setError('Failed to load data. Using demo data.');
      setUseMockData(true);
      
      // Fallback to mock
      try {
        const mockRes = await fetch('/data/mock-data.json');
        const mockData = await mockRes.json();
        setCampaigns(mockData.campaigns);
        setTrendData(mockData.performance_trend);
      } catch (e) {
        setError('Failed to load any data.');
      }
    } finally {
      setLoading(false);
    }
  };

  // Calculate KPIs from campaigns data
  const kpis = useMemo(() => {
    if (campaigns.length === 0) return null;

    const activeCampaigns = campaigns.filter(c => c.status === 'active');
    const totalImpressions = activeCampaigns.reduce((sum, c) => sum + (c.impressions || 0), 0);
    const totalClicks = activeCampaigns.reduce((sum, c) => sum + (c.clicks || 0), 0);
    const totalConversions = activeCampaigns.reduce((sum, c) => sum + (c.conversions || 0), 0);
    const totalSpend = activeCampaigns.reduce((sum, c) => sum + (parseFloat(c.spend) || 0), 0);
    const avgCTR = activeCampaigns.length > 0 
      ? activeCampaigns.reduce((sum, c) => sum + (parseFloat(c.ctr) || 0), 0) / activeCampaigns.length 
      : 0;
    const avgROAS = activeCampaigns.filter(c => c.roas > 0).length > 0
      ? activeCampaigns.filter(c => c.roas > 0).reduce((sum, c) => sum + (parseFloat(c.roas) || 0), 0) / activeCampaigns.filter(c => c.roas > 0).length
      : 0;

    return {
      impressions: totalImpressions,
      clicks: totalClicks,
      ctr: avgCTR,
      conversions: totalConversions,
      spend: totalSpend,
      roas: avgROAS,
    };
  }, [campaigns]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-surface-900 dark:text-surface-100">
            Campaign Dashboard
          </h1>
          <p className="text-surface-600 dark:text-surface-400 mt-1">
            Monitor and analyze your campaign performance
          </p>
        </div>
        <DateRangePicker value={dateRange} onChange={setDateRange} />
      </div>

      {/* KPI Cards */}
      {kpis && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <KPICard
            title="Impressions"
            value={kpis.impressions}
            format="number"
            trend={12.5}
            icon="👁️"
          />
          <KPICard
            title="Clicks"
            value={kpis.clicks}
            format="number"
            trend={8.3}
            icon="👆"
          />
          <KPICard
            title="CTR"
            value={kpis.ctr}
            format="percent"
            trend={-2.1}
            icon="📊"
          />
          <KPICard
            title="Conversions"
            value={kpis.conversions}
            format="number"
            trend={15.7}
            icon="🎯"
          />
          <KPICard
            title="Spend"
            value={kpis.spend}
            format="currency"
            trend={5.4}
            icon="💰"
          />
          <KPICard
            title="ROAS"
            value={kpis.roas}
            format="roas"
            trend={3.2}
            icon="📈"
          />
        </div>
      )}

      {/* Performance Chart */}
      {trendData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <PerformanceChart data={trendData} dateRange={dateRange} />
        </motion.div>
      )}

      {/* Campaign Table */}
      {campaigns.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <CampaignTable campaigns={campaigns} />
        </motion.div>
      )}

      {/* Error Message */}
      {error && (
        <div className="glass-card p-4 border-l-4 border-yellow-500">
          <p className="text-sm text-yellow-800 dark:text-yellow-200">
            ⚠️ {error}
          </p>
          <p className="text-xs text-yellow-600 dark:text-yellow-300 mt-1">
            Backend server start karne ke liye: <code className="bg-yellow-100 dark:bg-yellow-900 px-2 py-1 rounded">cd backend && npm run dev</code>
          </p>
        </div>
      )}
    </div>
  );
}
