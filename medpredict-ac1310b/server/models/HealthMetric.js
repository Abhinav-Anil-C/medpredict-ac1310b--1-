const mongoose = require('mongoose');

const healthMetricSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  type: {
    type: String,
    required: true,
    enum: ['heartRate', 'weight', 'bloodPressure', 'bloodGlucose', 'temperature'],
    index: true
  },
  value: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  date: {
    type: Date,
    default: Date.now,
    index: true
  },
  notes: {
    type: String,
    default: ''
  }
}, {
  timestamps: true,
  versionKey: false
});

// Create compound index for efficient queries
healthMetricSchema.index({ userId: 1, type: 1, date: -1 });

const HealthMetric = mongoose.model('HealthMetric', healthMetricSchema);

module.exports = HealthMetric;