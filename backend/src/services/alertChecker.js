const { query: dbQuery } = require('../config/database');

// Alert checker service - checks campaigns for alert conditions
const alertChecker = async (io) => {
  try {
    // Check for low CTR campaigns (CTR < 1.5%)
    const lowCtrCampaigns = await dbQuery(
      `SELECT 
        c.id,
        c.name,
        c.ctr,
        c.client_id,
        cl.name AS client_name
       FROM campaigns c
       LEFT JOIN clients cl ON c.client_id = cl.id
       WHERE c.status = 'active' 
       AND c.deleted_at IS NULL
       AND c.ctr < 1.5
       AND c.ctr > 0`
    );

    for (const campaign of lowCtrCampaigns.rows) {
      // Check if alert already exists in last hour
      const existingAlert = await dbQuery(
        `SELECT id FROM alerts 
         WHERE campaign_id = $1 
         AND type = 'ctr_low'
         AND created_at > NOW() - INTERVAL '1 hour'`,
        [campaign.id]
      );

      if (existingAlert.rows.length === 0) {
        // Create alert
        const alert = await dbQuery(
          `INSERT INTO alerts (campaign_id, user_id, type, title, message, threshold_value, current_value, severity)
           VALUES ($1, NULL, 'ctr_low', $2, $3, $4, $5, 'medium')
           RETURNING *`,
          [
            campaign.id,
            `Low CTR Alert: ${campaign.name}`,
            `Campaign CTR (${campaign.ctr}%) has dropped below the 1.5% threshold`,
            1.5,
            campaign.ctr,
          ]
        );

        // Emit WebSocket event
        io.emit('alert:new', {
          ...alert.rows[0],
          campaign_name: campaign.name,
        });

        console.log(`[Alert] Low CTR detected for campaign: ${campaign.name}`);
      }
    }

    // Check for budget exceeded campaigns (spend > 75% of budget)
    const budgetAlertCampaigns = await dbQuery(
      `SELECT 
        c.id,
        c.name,
        c.budget,
        c.spend,
        (c.spend / NULLIF(c.budget, 0) * 100) AS budget_pct,
        c.client_id,
        cl.name AS client_name
       FROM campaigns c
       LEFT JOIN clients cl ON c.client_id = cl.id
       WHERE c.status = 'active'
       AND c.deleted_at IS NULL
       AND c.budget > 0
       AND (c.spend / NULLIF(c.budget, 0)) >= 0.75`
    );

    for (const campaign of budgetAlertCampaigns.rows) {
      // Check if alert already exists in last hour
      const existingAlert = await dbQuery(
        `SELECT id FROM alerts 
         WHERE campaign_id = $1 
         AND type = 'budget_exceeded'
         AND created_at > NOW() - INTERVAL '1 hour'`,
        [campaign.id]
      );

      if (existingAlert.rows.length === 0) {
        const severity = campaign.budget_pct >= 90 ? 'critical' : 'high';

        // Create alert
        const alert = await dbQuery(
          `INSERT INTO alerts (campaign_id, user_id, type, title, message, threshold_value, current_value, severity)
           VALUES ($1, NULL, 'budget_exceeded', $2, $3, $4, $5, $6)
           RETURNING *`,
          [
            campaign.id,
            `Budget Alert: ${campaign.name}`,
            `Campaign has used ${campaign.budget_pct.toFixed(1)}% of budget ($${campaign.spend.toFixed(2)} / $${campaign.budget.toFixed(2)})`,
            75,
            campaign.budget_pct,
            severity,
          ]
        );

        // Emit WebSocket event
        io.emit('alert:new', {
          ...alert.rows[0],
          campaign_name: campaign.name,
        });

        console.log(`[Alert] Budget warning for campaign: ${campaign.name} (${campaign.budget_pct.toFixed(1)}%)`);
      }
    }
  } catch (error) {
    console.error('[Alert Checker Error]:', error);
  }
};

module.exports = { alertChecker };
