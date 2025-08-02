import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/useToast";
import { predictPregnancyRisk } from "@/api/predictions";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

type FormValues = {
  age: string;
  diastolicBP: string;
  bloodGlucose: string;
  bodyTemperature: string;
  heartRate: string;
};

export function PregnancyRisk() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>();
  const [prediction, setPrediction] = useState<{ risk: string; confidence: number } | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
      const result = await predictPregnancyRisk({
        age: parseFloat(data.age),
        diastolicBP: parseFloat(data.diastolicBP),
        bloodGlucose: parseFloat(data.bloodGlucose),
        bodyTemperature: parseFloat(data.bodyTemperature),
        heartRate: parseFloat(data.heartRate),
      });
      setPrediction(result);
      toast({
        title: "Prediction Complete",
        description: "The risk prediction has been calculated successfully.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to predict risk. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    reset();
    setPrediction(null);
  };

  return (
    <div className="container mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
          Pregnancy Risk Prediction
        </h1>

        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-opacity-50">
          <CardHeader>
            <CardTitle>Prediction Parameters</CardTitle>
            <CardDescription>
              Predicting the risk in pregnancy involves analyzing several parameters like age, blood sugar, blood pressure, etc.
              Our AI model evaluates these to predict the level of pregnancy risk.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="age">Age of the Person</Label>
                  <Input
                    id="age"
                    placeholder="28"
                    {...register("age", { required: "Age is required" })}
                  />
                  {errors.age && <p className="text-sm text-destructive">{errors.age.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="diastolicBP">Diastolic Blood Pressure (mmHg)</Label>
                  <Input
                    id="diastolicBP"
                    placeholder="80"
                    {...register("diastolicBP", { required: "Blood pressure is required" })}
                  />
                  {errors.diastolicBP && <p className="text-sm text-destructive">{errors.diastolicBP.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bloodGlucose">Blood Glucose (mmol/L)</Label>
                  <Input
                    id="bloodGlucose"
                    placeholder="5.6"
                    {...register("bloodGlucose", { required: "Blood glucose is required" })}
                  />
                  {errors.bloodGlucose && <p className="text-sm text-destructive">{errors.bloodGlucose.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bodyTemperature">Body Temperature (°C)</Label>
                  <Input
                    id="bodyTemperature"
                    placeholder="37.0"
                    {...register("bodyTemperature", { required: "Body temperature is required" })}
                  />
                  {errors.bodyTemperature && <p className="text-sm text-destructive">{errors.bodyTemperature.message}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="heartRate">Heart Rate (BPM)</Label>
                  <Input
                    id="heartRate"
                    placeholder="72"
                    {...register("heartRate", { required: "Heart rate is required" })}
                  />
                  {errors.heartRate && <p className="text-sm text-destructive">{errors.heartRate.message}</p>}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Button type="submit" disabled={loading} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    "Predict Pregnancy Risk"
                  )}
                </Button>
                <Button type="button" variant="outline" onClick={handleClear}>
                  Clear
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {prediction && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-card/50 backdrop-blur-sm border-opacity-50 border-2 border-blue-500 dark:border-blue-400">
              <CardHeader>
                <CardTitle>Prediction Result</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-2xl font-bold mb-2">
                    Risk Level: {prediction.risk}
                  </div>
                  <div className="text-lg text-muted-foreground">
                    Confidence: {(prediction.confidence * 100).toFixed(2)}%
                  </div>
                </div>
              </CardContent>
              <CardFooter className="text-sm text-muted-foreground">
                <p>Note: This prediction is based on the input parameters and should be used for informational purposes only. Always consult with a healthcare professional.</p>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}