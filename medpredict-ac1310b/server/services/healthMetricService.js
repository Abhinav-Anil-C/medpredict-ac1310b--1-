const HealthMetric = require('../models/HealthMetric');

class HealthMetricService {
  /**
   * Create a new health metric
   * @param {Object} data - The health metric data
   * @returns {Promise<Object>} The created health metric
   */
  static async create(data) {
    try {
      console.log(`Creating new health metric of type: ${data.type} for user: ${data.userId}`);
      const healthMetric = new HealthMetric(data);
      await healthMetric.save();
      console.log(`Health metric created with ID: ${healthMetric._id}`);
      return healthMetric;
    } catch (err) {
      console.error(`Error creating health metric: ${err.message}`, err);
      throw new Error(`Error creating health metric: ${err.message}`);
    }
  }

  /**
   * Get health metrics for a user
   * @param {string} userId - The user ID
   * @param {Object} filters - Optional filters (type, dateFrom, dateTo)
   * @returns {Promise<Array>} The list of health metrics
   */
  static async getByUser(userId, filters = {}) {
    try {
      console.log(`Retrieving health metrics for user: ${userId} with filters:`, filters);
      const query = { userId };

      if (filters.type) {
        query.type = filters.type;
      }

      if (filters.dateFrom || filters.dateTo) {
        query.date = {};
        if (filters.dateFrom) {
          query.date.$gte = new Date(filters.dateFrom);
        }
        if (filters.dateTo) {
          query.date.$lte = new Date(filters.dateTo);
        }
      }

      const metrics = await HealthMetric.find(query).sort({ date: -1 }).exec();
      console.log(`Retrieved ${metrics.length} health metrics for user: ${userId}`);
      return metrics;
    } catch (err) {
      console.error(`Error retrieving health metrics: ${err.message}`, err);
      throw new Error(`Error retrieving health metrics: ${err.message}`);
    }
  }

  /**
   * Get health metrics for analytics
   * @param {string} userId - The user ID
   * @param {number} daysBack - Number of days to look back (default: 30)
   * @returns {Promise<Object>} Organized health metrics for analytics
   */
  static async getAnalytics(userId, daysBack = 30) {
    try {
      console.log(`Retrieving analytics for user: ${userId} for the last ${daysBack} days`);
      const dateFrom = new Date();
      dateFrom.setDate(dateFrom.getDate() - daysBack);

      // Get all metrics for this time period
      const metrics = await HealthMetric.find({
        userId,
        date: { $gte: dateFrom }
      }).sort({ date: 1 }).exec();

      console.log(`Found ${metrics.length} metrics for analytics`);

      // Organize by type
      const result = {
        heartRate: [],
        weight: [],
        bloodPressure: []
      };

      metrics.forEach(metric => {
        const dateStr = metric.date.toISOString().split('T')[0];

        if (metric.type === 'heartRate') {
          result.heartRate.push({
            date: dateStr,
            value: metric.value
          });
        } else if (metric.type === 'weight') {
          result.weight.push({
            date: dateStr,
            value: metric.value
          });
        } else if (metric.type === 'bloodPressure') {
          result.bloodPressure.push({
            date: dateStr,
            systolic: metric.value.systolic,
            diastolic: metric.value.diastolic
          });
        }
      });

      console.log(`Processed analytics data with ${result.heartRate.length} heart rate records, ${result.weight.length} weight records, and ${result.bloodPressure.length} blood pressure records`);
      return result;
    } catch (err) {
      console.error(`Error retrieving health metrics analytics: ${err.message}`, err);
      throw new Error(`Error retrieving health metrics analytics: ${err.message}`);
    }
  }
}

module.exports = HealthMetricService;