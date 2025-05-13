
import React from "react";
import SafetyAnalysisScreen from "@/components/safety/SafetyAnalysisScreen";
import { Toaster } from "@/components/ui/toaster";
import { ChartContainer } from "@/components/ui/chart";

// Define a basic chart configuration
const chartConfig = {
  safetyScore: {
    color: "#9b87f5"
  },
  riskFactor: {
    color: "#F44336"
  },
  preventative: {
    color: "#20B2AA"
  }
};

const SafetyAnalysis = () => {
  return (
    <ChartContainer config={chartConfig}>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50">
        <SafetyAnalysisScreen />
        <Toaster />
      </div>
    </ChartContainer>
  );
};

export default SafetyAnalysis;
