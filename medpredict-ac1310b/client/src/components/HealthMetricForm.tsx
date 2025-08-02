import React, { useState } from 'react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useToast } from '../hooks/useToast';
import { addHealthMetric } from '../api/analytics';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from './ui/form';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import { Loader2 } from 'lucide-react';

// Define schema for validation
const formSchema = z.object({
  type: z.enum(['heartRate', 'weight', 'bloodPressure', 'bloodGlucose', 'temperature']),
  value: z.union([
    z.number(),
    z.object({
      systolic: z.number().min(60).max(250),
      diastolic: z.number().min(40).max(150)
    })
  ]).optional(),
  notes: z.string().optional(),
  systolic: z.number().min(60).max(250).optional(),
  diastolic: z.number().min(40).max(150).optional()
});

type FormData = z.infer<typeof formSchema>;

interface HealthMetricFormProps {
  onSuccess?: () => void;
}

export function HealthMetricForm({ onSuccess }: HealthMetricFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: 'heartRate',
      notes: ''
    }
  });

  // Get current type selection
  const currentType = form.watch('type');

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      // Format the data before sending to API
      let formattedData: any = {
        type: data.type,
        notes: data.notes
      };

      // Handle special case for blood pressure
      if (data.type === 'bloodPressure') {
        formattedData.value = {
          systolic: data.systolic,
          diastolic: data.diastolic
        };
      } else {
        formattedData.value = parseFloat(data.value as any);
      }

      await addHealthMetric(formattedData);
      toast({
        title: "Success",
        description: "Health metric added successfully",
      });
      form.reset();
      if (onSuccess) onSuccess();
    } catch (error) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Add Health Metric</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Metric Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a metric type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="heartRate">Heart Rate (BPM)</SelectItem>
                      <SelectItem value="weight">Weight (kg)</SelectItem>
                      <SelectItem value="bloodPressure">Blood Pressure</SelectItem>
                      <SelectItem value="bloodGlucose">Blood Glucose (mmol/L)</SelectItem>
                      <SelectItem value="temperature">Body Temperature (°C)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            {currentType === 'bloodPressure' ? (
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="systolic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Systolic (mmHg)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="120"
                          {...field}
                          onChange={e => field.onChange(parseFloat(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="diastolic"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Diastolic (mmHg)</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="80"
                          {...field}
                          onChange={e => field.onChange(parseFloat(e.target.value))}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            ) : (
              <FormField
                control={form.control}
                name="value"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>
                      {currentType === 'heartRate' && 'Heart Rate (BPM)'}
                      {currentType === 'weight' && 'Weight (kg)'}
                      {currentType === 'bloodGlucose' && 'Blood Glucose (mmol/L)'}
                      {currentType === 'temperature' && 'Temperature (°C)'}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step={currentType === 'temperature' || currentType === 'weight' || currentType === 'bloodGlucose' ? '0.1' : '1'}
                        placeholder="Enter value"
                        {...field}
                        onChange={e => field.onChange(e.target.value === '' ? undefined : parseFloat(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes (optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Add any additional notes here"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Add Metric"
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}