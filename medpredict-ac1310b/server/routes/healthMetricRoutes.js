const express = require('express');
const router = express.Router();
const HealthMetricService = require('../services/healthMetricService');
const { requireUser } = require('./middleware/auth');

// Middleware to ensure user is authenticated
router.use(requireUser);

/**
 * @route POST /api/health-metrics
 * @desc Create a new health metric record
 */
router.post('/', async (req, res) => {
  try {
    const userId = req.user._id;
    const metricData = { ...req.body, userId };

    // Validate the request body
    if (!metricData.type) {
      return res.status(400).json({ error: 'Metric type is required' });
    }

    if (metricData.value === undefined) {
      return res.status(400).json({ error: 'Metric value is required' });
    }

    // Additional validation for blood pressure which has systolic and diastolic
    if (metricData.type === 'bloodPressure') {
      if (!metricData.value.systolic || !metricData.value.diastolic) {
        return res.status(400).json({ error: 'Blood pressure requires both systolic and diastolic values' });
      }
    }

    const healthMetric = await HealthMetricService.create(metricData);
    res.status(201).json(healthMetric);
  } catch (error) {
    console.error(`Error creating health metric: ${error.message}`);
    res.status(500).json({ error: error.message });
  }
});

/**
 * @route GET /api/health-metrics
 * @desc Get health metrics for the logged in user
 */
router.get('/', async (req, res) => {
  try {
    const userId = req.user._id;
    const { type, dateFrom, dateTo } = req.query;

    const healthMetrics = await HealthMetricService.getByUser(userId, {
      type,
      dateFrom,
      dateTo
    });

    res.status(200).json({ healthMetrics });
  } catch (error) {
    console.error(`Error retrieving health metrics: ${error.message}`);
    res.status(500).json({ error: error.message });
  }
});

/**
 * @route GET /api/health-metrics/analytics
 * @desc Get health metrics analytics for the logged in user
 */
router.get('/analytics', async (req, res) => {
  try {
    const userId = req.user._id;
    const daysBack = req.query.days ? parseInt(req.query.days) : 30;

    const analytics = await HealthMetricService.getAnalytics(userId, daysBack);

    res.status(200).json(analytics);
  } catch (error) {
    console.error(`Error retrieving health metrics analytics: ${error.message}`);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;