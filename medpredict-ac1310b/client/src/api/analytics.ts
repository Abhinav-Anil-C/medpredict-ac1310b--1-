import api from './api';

// Description: Get health metrics data
// Endpoint: GET /api/health-metrics/analytics
// Request: {}
// Response: { heartRate: Array<{ date: string, value: number }>, weight: Array<{ date: string, value: number }>, bloodPressure: Array<{ date: string, systolic: number, diastolic: number }> }
export const getHealthMetrics = async () => {
  try {
    const response = await api.get('/api/health-metrics/analytics');
    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error(error?.response?.data?.error || error.message);
  }
};

// Description: Add a new health metric
// Endpoint: POST /api/health-metrics
// Request: { type: string, value: number | { systolic: number, diastolic: number }, notes?: string }
// Response: The created health metric object
export const addHealthMetric = async (data: {
  type: 'heartRate' | 'weight' | 'bloodPressure' | 'bloodGlucose' | 'temperature',
  value: number | { systolic: number, diastolic: number },
  notes?: string
}) => {
  try {
    const response = await api.post('/api/health-metrics', data);
    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error(error?.response?.data?.error || error.message);
  }
};

// Description: Get filtered health metrics
// Endpoint: GET /api/health-metrics
// Request: { type?: string, dateFrom?: string, dateTo?: string }
// Response: { healthMetrics: Array<{ type: string, value: number | object, date: string, notes: string }> }
export const getFilteredHealthMetrics = async (filters: {
  type?: string,
  dateFrom?: string,
  dateTo?: string
}) => {
  try {
    const response = await api.get('/api/health-metrics', { params: filters });
    return response.data;
  } catch (error) {
    console.error(error);
    throw new Error(error?.response?.data?.error || error.message);
  }
};