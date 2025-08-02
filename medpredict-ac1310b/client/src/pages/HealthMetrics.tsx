import React, { useState } from 'react';
import { HealthMetricForm } from '../components/HealthMetricForm';
import { HealthMetricsList } from '../components/HealthMetricsList';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { motion } from 'framer-motion';

export function HealthMetrics() {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleMetricAdded = () => {
    // Force refresh of metrics list
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="container py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-8">Health Metrics</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <HealthMetricForm onSuccess={handleMetricAdded} />
          </div>

          <div className="md:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Monitor your health by recording key metrics like heart rate, blood pressure,
                  weight, and more. Tracking these values over time can help identify patterns
                  and trends in your health.
                </p>
              </CardContent>
            </Card>

            <HealthMetricsList key={refreshKey} />
          </div>
        </div>
      </motion.div>
    </div>
  );
}