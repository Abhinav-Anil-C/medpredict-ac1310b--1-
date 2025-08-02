import React, { useState, useEffect } from 'react';
import { getFilteredHealthMetrics } from '../api/analytics';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Loader2 } from 'lucide-react';
import { useToast } from '../hooks/useToast';
import { format } from 'date-fns';

interface HealthMetric {
  _id: string;
  type: string;
  value: number | { systolic: number; diastolic: number };
  date: string;
  notes: string;
}

export function HealthMetricsList() {
  const [metrics, setMetrics] = useState<HealthMetric[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const { toast } = useToast();

  const fetchMetrics = async () => {
    setIsLoading(true);
    try {
      const filters = filter !== 'all' ? { type: filter } : {};
      const response = await getFilteredHealthMetrics(filters);
      setMetrics(response.healthMetrics);
    } catch (error) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive'
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, [filter]);

  const formatValue = (metric: HealthMetric) => {
    const { type, value } = metric;

    if (type === 'bloodPressure' && typeof value === 'object') {
      return `${value.systolic}/${value.diastolic} mmHg`;
    } else if (type === 'heartRate') {
      return `${value} BPM`;
    } else if (type === 'weight') {
      return `${value} kg`;
    } else if (type === 'bloodGlucose') {
      return `${value} mmol/L`;
    } else if (type === 'temperature') {
      return `${value} °C`;
    }

    return value;
  };

  const formatType = (type: string) => {
    switch (type) {
      case 'heartRate': return 'Heart Rate';
      case 'weight': return 'Weight';
      case 'bloodPressure': return 'Blood Pressure';
      case 'bloodGlucose': return 'Blood Glucose';
      case 'temperature': return 'Body Temperature';
      default: return type;
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Health Metrics</CardTitle>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Metrics</SelectItem>
            <SelectItem value="heartRate">Heart Rate</SelectItem>
            <SelectItem value="weight">Weight</SelectItem>
            <SelectItem value="bloodPressure">Blood Pressure</SelectItem>
            <SelectItem value="bloodGlucose">Blood Glucose</SelectItem>
            <SelectItem value="temperature">Temperature</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : metrics.length === 0 ? (
          <p className="text-center py-8 text-muted-foreground">No health metrics found.</p>
        ) : (
          <div className="space-y-4">
            {metrics.map((metric) => (
              <div
                key={metric._id}
                className="flex flex-col p-4 border rounded-lg"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{formatType(metric.type)}</h3>
                    <p className="text-2xl font-bold">{formatValue(metric)}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {format(new Date(metric.date), 'PPP p')}
                  </span>
                </div>
                {metric.notes && (
                  <p className="mt-2 text-sm text-muted-foreground">{metric.notes}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}