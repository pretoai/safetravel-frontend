
import React from "react";
import SafetyAnalysisScreen from "@/components/safety/SafetyAnalysisScreen";
import { Toaster } from "@/components/ui/toaster";
import { ChartContainer } from "@/components/ui/chart";

const SafetyAnalysis = () => {
  return (
    <ChartContainer>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50">
        <SafetyAnalysisScreen />
        <Toaster />
      </div>
    </ChartContainer>
  );
};

export default SafetyAnalysis;
