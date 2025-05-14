
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SafetyAnalysisScreen from "@/components/safety/SafetyAnalysisScreen";
import { Toaster } from "@/components/ui/toaster";
import { ChartContainer } from "@/components/ui/chart";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import AdvancedSafetyFeatures from "@/components/safety/AdvancedSafetyFeatures";
import SafetyBuddySystem from "@/components/safety/SafetyBuddySystem";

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
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <ChartContainer config={chartConfig}>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50">
        {/* Header */}
        <div className="bg-white py-4 px-5 flex justify-between items-center shadow-sm sticky top-0 z-10">
          <Button 
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="mr-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-semibold">Safety Analysis</h1>
          <div className="w-10"></div> {/* Empty div for spacing */}
        </div>
        
        <div className="container max-w-4xl mx-auto px-4 py-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="advanced">Advanced Features</TabsTrigger>
              <TabsTrigger value="buddies">Safety Buddies</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview">
              <SafetyAnalysisScreen />
            </TabsContent>
            
            <TabsContent value="advanced">
              <AdvancedSafetyFeatures />
            </TabsContent>
            
            <TabsContent value="buddies">
              <SafetyBuddySystem />
            </TabsContent>
          </Tabs>
        </div>
        
        <Toaster />
      </div>
    </ChartContainer>
  );
};

export default SafetyAnalysis;
