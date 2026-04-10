-- ============================================
-- USEFUL QUERIES FOR ADVERTISING AGENCY PLATFORM
-- ============================================

-- ============================================
-- SPEED TASK Q3: Top 5 Campaigns by ROAS per Client
-- ============================================
WITH RankedCampaigns AS (
    SELECT 
        c.id AS campaign_id,
        c.name AS campaign_name,
        cl.name AS client_name,
        c.roas,
        c.budget,
        c.spend,
        c.impressions,
        c.clicks,
        c.conversions,
        c.status,
        ROW_NUMBER() OVER (PARTITION BY c.client_id ORDER BY c.roas DESC) as rank
    FROM campaigns c
    JOIN clients cl ON c.client_id = cl.id
    WHERE c.deleted_at IS NULL
    AND c.roas > 0
)
SELECT 
    campaign_id,
    campaign_name,
    client_name,
    roas,
    budget,
    spend,
    impressions,
    clicks,
    conversions,
    status
FROM RankedCampaigns
WHERE rank <= 5
ORDER BY client_name, roas DESC;

-- ============================================
-- Campaign Performance Summary
-- ============================================
SELECT 
    c.id,
    c.name,
    cl.name AS client_name,
    c.status,
    c.budget,
    c.spend,
    c.impressions,
    c.clicks,
    c.conversions,
    c.ctr,
    c.roas,
    (c.spend / NULLIF(c.clicks, 0)) AS cpc,
    (c.spend / NULLIF(c.conversions, 0)) AS cpa,
    ((c.budget - c.spend) / c.budget * 100) AS budget_remaining_pct
FROM campaigns c
JOIN clients cl ON c.client_id = cl.id
WHERE c.deleted_at IS NULL
ORDER BY c.created_at DESC;

-- ============================================
-- Daily Performance Trend (Last 30 Days)
-- ============================================
SELECT 
    pm.date,
    c.name AS campaign_name,
    pm.impressions,
    pm.clicks,
    pm.conversions,
    pm.spend,
    pm.revenue,
    pm.ctr,
    pm.roas
FROM performance_metrics pm
JOIN campaigns c ON pm.campaign_id = c.id
WHERE pm.date >= CURRENT_DATE - INTERVAL '29 days'
AND c.deleted_at IS NULL
ORDER BY pm.date DESC;

-- ============================================
-- Alert Summary by User
-- ============================================
SELECT 
    u.email,
    COUNT(a.id) AS total_alerts,
    COUNT(a.id) FILTER (WHERE a.is_read = false) AS unread_alerts,
    COUNT(a.id) FILTER (WHERE a.severity = 'critical') AS critical_alerts,
    COUNT(a.id) FILTER (WHERE a.severity = 'high') AS high_alerts
FROM users u
LEFT JOIN alerts a ON u.id = a.user_id
GROUP BY u.id, u.email
ORDER BY unread_alerts DESC;

-- ============================================
-- Client Performance Overview
-- ============================================
SELECT 
    cl.id AS client_id,
    cl.name AS client_name,
    cl.industry,
    COUNT(c.id) AS total_campaigns,
    COUNT(c.id) FILTER (WHERE c.status = 'active') AS active_campaigns,
    SUM(c.budget) AS total_budget,
    SUM(c.spend) AS total_spend,
    SUM(c.impressions) AS total_impressions,
    SUM(c.clicks) AS total_clicks,
    SUM(c.conversions) AS total_conversions,
    AVG(c.roas) AS avg_roas,
    AVG(c.ctr) AS avg_ctr
FROM clients cl
LEFT JOIN campaigns c ON cl.id = c.client_id AND c.deleted_at IS NULL
GROUP BY cl.id, cl.name, cl.industry
ORDER BY total_spend DESC;

-- ============================================
-- Budget Utilization Report
-- ============================================
SELECT 
    c.id,
    c.name,
    cl.name AS client_name,
    c.budget,
    c.spend,
    (c.spend / c.budget * 100) AS budget_utilization_pct,
    CASE 
        WHEN (c.spend / c.budget) >= 0.9 THEN 'Critical'
        WHEN (c.spend / c.budget) >= 0.75 THEN 'Warning'
        WHEN (c.spend / c.budget) >= 0.5 THEN 'On Track'
        ELSE 'Low Spend'
    END AS budget_status
FROM campaigns c
JOIN clients cl ON c.client_id = cl.id
WHERE c.deleted_at IS NULL
AND c.status = 'active'
ORDER BY budget_utilization_pct DESC;
