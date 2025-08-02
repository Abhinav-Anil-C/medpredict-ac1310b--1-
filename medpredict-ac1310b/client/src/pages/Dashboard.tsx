import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

export function Dashboard() {
  return (
    <div className="container mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
          Dashboard
        </h1>

        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-opacity-50">
          <CardHeader>
            <CardTitle>Dashboard Under Construction</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-muted-foreground">
              Our dashboard feature is currently in development. Check back soon for advanced analytics and visualizations.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}