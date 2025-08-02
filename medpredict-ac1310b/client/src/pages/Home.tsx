import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

export function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
          Welcome to MedPredict
        </h1>
        
        <Card className="max-w-md mx-auto mt-6 bg-card/50 backdrop-blur-sm border-opacity-50">
          <CardContent className="pt-6">
            <p className="text-lg text-muted-foreground">
              Choose an option from the sidebar to get started.
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}