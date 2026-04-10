-- ============================================
-- ADVERTISING AGENCY PLATFORM - DATABASE SCHEMA
-- ============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- USERS & AUTHENTICATION
-- ============================================
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'user' CHECK (role IN ('admin', 'user', 'manager')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- CLIENTS
-- ============================================
CREATE TABLE clients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    industry VARCHAR(100),
    website VARCHAR(255),
    competitors TEXT[],
    contact_email VARCHAR(255),
    contact_phone VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- CAMPAIGNS
-- ============================================
CREATE TABLE campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'paused', 'completed', 'archived')),
    objective VARCHAR(100),
    target_audience TEXT,
    budget DECIMAL(15, 2) NOT NULL DEFAULT 0,
    spend DECIMAL(15, 2) NOT NULL DEFAULT 0,
    impressions BIGINT DEFAULT 0,
    clicks BIGINT DEFAULT 0,
    conversions INTEGER DEFAULT 0,
    ctr DECIMAL(5, 2) DEFAULT 0,
    roas DECIMAL(10, 2) DEFAULT 0,
    start_date DATE,
    end_date DATE,
    channels JSONB,
    creative_brief JSONB,
    deleted_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- PERFORMANCE METRICS (Time-series data)
-- ============================================
CREATE TABLE performance_metrics (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE,
    date DATE NOT NULL,
    impressions BIGINT DEFAULT 0,
    clicks BIGINT DEFAULT 0,
    conversions INTEGER DEFAULT 0,
    spend DECIMAL(15, 2) DEFAULT 0,
    revenue DECIMAL(15, 2) DEFAULT 0,
    ctr DECIMAL(5, 2) DEFAULT 0,
    cpc DECIMAL(10, 4) DEFAULT 0,
    cpa DECIMAL(10, 2) DEFAULT 0,
    roas DECIMAL(10, 2) DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(campaign_id, date)
);

-- ============================================
-- ALERTS & NOTIFICATIONS
-- ============================================
CREATE TABLE alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    campaign_id UUID REFERENCES campaigns(id) ON DELETE SET NULL,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('ctr_low', 'budget_exceeded', 'campaign_ended', 'milestone_reached')),
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    threshold_value DECIMAL(15, 2),
    current_value DECIMAL(15, 2),
    is_read BOOLEAN DEFAULT FALSE,
    severity VARCHAR(20) DEFAULT 'medium' CHECK (severity IN ('low', 'medium', 'high', 'critical')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- CREATIVE BRIEFS
-- ============================================
CREATE TABLE creative_briefs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    campaign_id UUID REFERENCES campaigns(id) ON DELETE CASCADE,
    client_details JSONB NOT NULL,
    campaign_objective JSONB NOT NULL,
    creative_preferences JSONB NOT NULL,
    ai_output JSONB,
    status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'submitted', 'approved', 'rejected')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- AI GENERATION REQUESTS (Logging)
-- ============================================
CREATE TABLE ai_generation_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    request_id VARCHAR(255) UNIQUE NOT NULL,
    endpoint VARCHAR(100) NOT NULL,
    input_payload JSONB,
    output_payload JSONB,
    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed')),
    processing_time_ms INTEGER,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
CREATE INDEX idx_campaigns_client_id ON campaigns(client_id);
CREATE INDEX idx_campaigns_status ON campaigns(status);
CREATE INDEX idx_campaigns_deleted_at ON campaigns(deleted_at);
CREATE INDEX idx_performance_metrics_campaign_date ON performance_metrics(campaign_id, date);
CREATE INDEX idx_alerts_user_id ON alerts(user_id);
CREATE INDEX idx_alerts_is_read ON alerts(is_read);
CREATE INDEX idx_alerts_created_at ON alerts(created_at);
CREATE INDEX idx_creative_briefs_campaign_id ON creative_briefs(campaign_id);

-- ============================================
-- SEED DATA
-- ============================================

-- Insert demo user (password: password123)
INSERT INTO users (email, password_hash, full_name, role) VALUES
('demo@agency.com', '$2b$10$rN8VqhK5KzKx9xQZJ5YHGOqLhZpLqKzW3nX5jZQpY3kZ7xQxQxQxO', 'Demo User', 'admin');

-- Insert demo clients
INSERT INTO clients (name, industry, website, competitors, contact_email) VALUES
('Lumiere Skincare', 'Beauty & Skincare', 'https://lumiere.com', '{"Glossier","The Ordinary","CeraVe"}', 'contact@lumiere.com'),
('TechFlow Analytics', 'Technology', 'https://techflow.io', '{"Mixpanel","Amplitude","Hotjar"}', 'hello@techflow.io'),
('GreenPlate Meals', 'Food & Beverage', 'https://greenplate.com', '{"HelloFresh","BlueApron","Sunbasket"}', 'info@greenplate.com');

-- Insert demo campaigns
INSERT INTO campaigns (id, client_id, name, status, objective, target_audience, budget, spend, impressions, clicks, conversions, ctr, roas, start_date, end_date, channels) VALUES
('c001', (SELECT id FROM clients WHERE name = 'Lumiere Skincare'), 'Lumiere Summer Launch', 'active', 'Brand Awareness', 'Women 25-45, interested in skincare and beauty', 50000.00, 32450.00, 2400000, 48000, 1200, 2.00, 3.45, '2024-06-01', '2024-08-31', '{"instagram": 40, "facebook": 30, "tiktok": 20, "google": 10}'),
('c002', (SELECT id FROM clients WHERE name = 'TechFlow Analytics'), 'Q3 SaaS Growth Campaign', 'active', 'Lead Generation', 'B2B Decision Makers, CTOs, Data Analysts', 75000.00, 58200.00, 1800000, 36000, 2400, 2.00, 4.12, '2024-07-01', '2024-09-30', '{"linkedin": 50, "google": 30, "twitter": 20}'),
('c003', (SELECT id FROM clients WHERE name = 'GreenPlate Meals'), 'Healthy Eating Initiative', 'active', 'Conversions', 'Health-conscious professionals 28-50', 35000.00, 28900.00, 1200000, 24000, 960, 2.00, 2.87, '2024-05-15', '2024-07-15', '{"facebook": 35, "instagram": 35, "youtube": 20, "tiktok": 10}'),
('c004', (SELECT id FROM clients WHERE name = 'Lumiere Skincare'), 'Holiday Gift Sets Promo', 'paused', 'Sales', 'Existing customers + lookalike audiences', 25000.00, 18750.00, 980000, 19600, 588, 2.00, 3.21, '2024-11-01', '2024-12-31', '{"instagram": 45, "facebook": 35, "pinterest": 20}'),
('c005', (SELECT id FROM clients WHERE name = 'TechFlow Analytics'), 'Product Launch - AI Features', 'draft', 'Product Launch', 'Enterprise clients, AI/ML teams', 100000.00, 0.00, 0, 0, 0, 0.00, 0.00, '2024-10-01', '2024-12-31', '{"linkedin": 60, "google": 25, "youtube": 15}');

-- Insert 30-day performance metrics for campaign c001
INSERT INTO performance_metrics (campaign_id, date, impressions, clicks, conversions, spend, revenue, ctr, cpc, cpa, roas)
SELECT 
    'c001',
    generate_series(CURRENT_DATE - INTERVAL '29 days', CURRENT_DATE, '1 day')::date as date,
    (80000 + (random() * 20000))::bigint as impressions,
    (1600 + (random() * 400))::bigint as clicks,
    (40 + (random() * 20))::integer as conversions,
    (1000 + (random() * 200))::decimal(15,2) as spend,
    (3500 + (random() * 1000))::decimal(15,2) as revenue,
    (2.0 + (random() * 0.5 - 0.25))::decimal(5,2) as ctr,
    (0.60 + (random() * 0.2 - 0.1))::decimal(10,4) as cpc,
    (25 + (random() * 10 - 5))::decimal(10,2) as cpa,
    (3.45 + (random() * 0.5 - 0.25))::decimal(10,2) as roas;

-- Insert some demo alerts
INSERT INTO alerts (campaign_id, user_id, type, title, message, threshold_value, current_value, severity, is_read) VALUES
('c001', (SELECT id FROM users WHERE email = 'demo@agency.com'), 'ctr_low', 'CTR Below Threshold', 'Campaign CTR dropped below 1.5%', 1.50, 1.35, 'medium', false),
('c002', (SELECT id FROM users WHERE email = 'demo@agency.com'), 'budget_exceeded', 'Budget Alert', 'Campaign spend exceeded 75% of budget', 75.00, 77.60, 'high', false),
('c003', (SELECT id FROM users WHERE email = 'demo@agency.com'), 'milestone_reached', 'Conversion Milestone', 'Campaign reached 1000 conversions!', NULL, NULL, 'low', true);
