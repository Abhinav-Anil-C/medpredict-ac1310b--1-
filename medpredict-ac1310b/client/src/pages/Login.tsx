import React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Stethoscope, User } from "lucide-react";

export function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-background to-secondary dark:from-gray-900 dark:to-gray-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Card className="bg-card/50 backdrop-blur-sm border-opacity-50">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold">MedPredict</CardTitle>
            <CardDescription>
              Choose your account type to login
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Link to="/login-doctor">
              <Button
                variant="outline"
                className="w-full h-20 text-lg flex items-center justify-center gap-3 hover:bg-primary hover:text-primary-foreground"
              >
                <Stethoscope className="h-6 w-6" />
                Login as Doctor
              </Button>
            </Link>
            
            <Link to="/login-patient">
              <Button
                variant="outline"
                className="w-full h-20 text-lg flex items-center justify-center gap-3 hover:bg-primary hover:text-primary-foreground"
              >
                <User className="h-6 w-6" />
                Login as Patient
              </Button>
            </Link>
          </CardContent>
          <CardFooter className="flex flex-col">
            <div className="text-center text-sm text-muted-foreground">
              Don't have an account?{" "}
              <Link to="/register" className="text-primary hover:underline">
                Register
              </Link>
            </div>
          </CardFooter>
        </Card>
      </motion.div>
    </div>
  );
}