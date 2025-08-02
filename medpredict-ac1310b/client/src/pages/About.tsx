import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

export function About() {
  return (
    <div className="container mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
          About Us
        </h1>

        <Card className="mb-8 bg-card/50 backdrop-blur-sm border-opacity-50">
          <CardHeader>
            <CardTitle>MedPredict</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p>
              MedPredict is an AI-powered web app focused on maternal and fetal health risk prediction.
            </p>
            <p>
              It uses clinical parameters and machine learning to assist healthcare professionals in early diagnosis and prevention strategies.
            </p>
            <p>
              Built using the MERN stack.
            </p>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="bg-card/50 backdrop-blur-sm border-opacity-50">
            <CardHeader>
              <CardTitle>Our Mission</CardTitle>
            </CardHeader>
            <CardContent>
              <p>To improve maternal and fetal healthcare outcomes through accessible AI-driven predictions.</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-opacity-50">
            <CardHeader>
              <CardTitle>Technology</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Leveraging the latest in machine learning and web technologies to deliver accurate risk assessments.</p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-opacity-50">
            <CardHeader>
              <CardTitle>Our Team</CardTitle>
            </CardHeader>
            <CardContent>
              <p>A dedicated team of healthcare professionals, developers, and data scientists from across India.</p>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}