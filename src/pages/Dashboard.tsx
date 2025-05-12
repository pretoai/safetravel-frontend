
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Bell, Shield, MapPin, Calendar, AlertTriangle, 
  ChevronRight, ArrowRight, Clock, CheckCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "@/hooks/use-toast";
import DashboardNavigation from "@/components/dashboard/DashboardNavigation";
import { SafetyCheckInWidget } from "@/components/dashboard/SafetyCheckInWidget";

// Mock data for the dashboard
const recentDestinations = [
  {
    id: "1",
    name: "Barcelona",
    country: "Spain",
    image: "https://source.unsplash.com/random/300x200/?barcelona",
    safetyScore: 92
  },
  {
    id: "2",
    name: "Tokyo",
    country: "Japan",
    image: "https://source.unsplash.com/random/300x200/?tokyo",
    safetyScore: 95
  },
  {
    id: "3",
    name: "Paris",
    country: "France",
    image: "https://source.unsplash.com/random/300x200/?paris",
    safetyScore: 87
  }
];

const savedItems = [
  {
    id: "1",
    name: "Hotel Catalonia",
    type: "Accommodation",
    location: "Barcelona, Spain",
    image: "https://source.unsplash.com/random/300x200/?hotel",
    safetyScore: 94
  },
  {
    id: "2",
    name: "Kyoto Gardens",
    type: "Attraction",
    location: "Kyoto, Japan",
    image: "https://source.unsplash.com/random/300x200/?garden",
    safetyScore: 98
  },
  {
    id: "3",
    name: "Café de Paris",
    type: "Restaurant",
    location: "Paris, France",
    image: "https://source.unsplash.com/random/300x200/?cafe",
    safetyScore: 90
  }
];

const recommendations = [
  {
    id: "1",
    name: "Copenhagen",
    country: "Denmark",
    image: "https://source.unsplash.com/random/300x200/?copenhagen",
    safetyScore: 96,
    reason: "Based on your preference for urban exploration"
  },
  {
    id: "2",
    name: "Singapore",
    country: "Singapore",
    image: "https://source.unsplash.com/random/300x200/?singapore",
    safetyScore: 98,
    reason: "High safety rating for female travelers"
  },
  {
    id: "3",
    name: "Zürich",
    country: "Switzerland",
    image: "https://source.unsplash.com/random/300x200/?zurich",
    safetyScore: 97,
    reason: "Matches your interest in cultural experiences"
  }
];

const safetyTips = [
  "Always share your itinerary with a trusted contact when traveling to new destinations.",
  "Keep digital copies of important documents accessible from any device.",
  "Research local emergency numbers before arriving at a new destination.",
  "Consider using a doorstop alarm for additional security in accommodations.",
  "Set up regular check-in times with friends or family when traveling solo."
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [showTooltips, setShowTooltips] = useState(true);
  const [currentTip, setCurrentTip] = useState(0);

  // Change safety tip every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % safetyTips.length);
    }, 10000);
    
    return () => clearInterval(interval);
  }, []);

  // Dismiss tooltips after they've been viewed
  useEffect(() => {
    if (showTooltips) {
      const timer = setTimeout(() => {
        setShowTooltips(false);
        toast({
          title: "Tour completed",
          description: "You can now explore the dashboard on your own",
        });
      }, 15000);
      
      return () => clearTimeout(timer);
    }
  }, [showTooltips]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50 pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-gray-800">Your Dashboard</h1>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" onClick={() => toast({ title: "Notifications", description: "You have no new notifications" })}>
              <Bell className="h-5 w-5 text-gray-600" />
            </Button>
            <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center text-white">
              JD
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 pt-6 space-y-8">
        {/* Welcome Section */}
        <section>
          <TooltipProvider>
            {showTooltips && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="bg-white rounded-xl p-6 shadow-sm relative">
                    <h2 className="text-xl font-medium">Welcome back, Jane!</h2>
                    <p className="text-gray-600 mt-1">Ready to explore safely?</p>
                    <Button 
                      className="mt-4"
                      onClick={() => navigate("/search")}
                    >
                      Find Safe Destinations
                    </Button>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="bottom" align="start" className="w-80 p-4">
                  <p className="font-medium">Welcome to your dashboard!</p>
                  <p className="text-sm mt-1">This is where you can manage your trips, check safety information, and find new destinations to explore.</p>
                </TooltipContent>
              </Tooltip>
            )}
            {!showTooltips && (
              <div className="bg-white rounded-xl p-6 shadow-sm relative">
                <h2 className="text-xl font-medium">Welcome back, Jane!</h2>
                <p className="text-gray-600 mt-1">Ready to explore safely?</p>
                <Button 
                  className="mt-4"
                  onClick={() => navigate("/search")}
                >
                  Find Safe Destinations
                </Button>
              </div>
            )}
          </TooltipProvider>
        </section>
        
        {/* Safety Check-In */}
        <section>
          <TooltipProvider>
            {showTooltips && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="w-full">
                    <SafetyCheckInWidget />
                  </div>
                </TooltipTrigger>
                <TooltipContent side="right" className="w-80 p-4">
                  <p className="font-medium">Safety Check-In Feature</p>
                  <p className="text-sm mt-1">Set check-in times and we'll send notifications to remind you. If you don't check-in, we can alert your emergency contacts.</p>
                </TooltipContent>
              </Tooltip>
            )}
            {!showTooltips && <SafetyCheckInWidget />}
          </TooltipProvider>
        </section>
        
        {/* Recent Destinations */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Recent Destinations</h2>
            <Button variant="ghost" size="sm" className="text-primary flex items-center">
              <span>View all</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentDestinations.map((destination) => (
              <TooltipProvider key={destination.id}>
                {showTooltips && destination.id === "1" ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Card 
                        className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => navigate(`/destination/${destination.id}`)}
                      >
                        <div className="h-40 relative">
                          <img
                            src={destination.image}
                            alt={destination.name}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute top-2 right-2">
                            <div className={`bg-white px-2 py-1 rounded-full font-medium text-sm flex items-center ${
                              destination.safetyScore >= 90 ? 'text-green-600' : 
                              destination.safetyScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              <Shield className="h-4 w-4 mr-1" />
                              {destination.safetyScore}
                            </div>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-medium">{destination.name}</h3>
                          <p className="text-sm text-gray-600">{destination.country}</p>
                        </CardContent>
                      </Card>
                    </TooltipTrigger>
                    <TooltipContent side="top" className="w-80 p-4">
                      <p className="font-medium">Destination Safety Score</p>
                      <p className="text-sm mt-1">Each destination has a safety score from 1-100. Higher scores mean safer locations based on real data from female travelers.</p>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <Card 
                    className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => navigate(`/destination/${destination.id}`)}
                  >
                    <div className="h-40 relative">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <div className={`bg-white px-2 py-1 rounded-full font-medium text-sm flex items-center ${
                          destination.safetyScore >= 90 ? 'text-green-600' : 
                          destination.safetyScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          <Shield className="h-4 w-4 mr-1" />
                          {destination.safetyScore}
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium">{destination.name}</h3>
                      <p className="text-sm text-gray-600">{destination.country}</p>
                    </CardContent>
                  </Card>
                )}
              </TooltipProvider>
            ))}
          </div>
        </section>
        
        {/* Saved Items */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Saved Items</h2>
            <Button variant="ghost" size="sm" className="text-primary flex items-center">
              <span>View all</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {savedItems.map((item) => (
              <TooltipProvider key={item.id}>
                {showTooltips && item.id === "1" ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Card className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                        <div className="h-40 relative">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute top-2 right-2">
                            <div className={`bg-white px-2 py-1 rounded-full font-medium text-sm flex items-center ${
                              item.safetyScore >= 90 ? 'text-green-600' : 
                              item.safetyScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              <Shield className="h-4 w-4 mr-1" />
                              {item.safetyScore}
                            </div>
                          </div>
                          <div className="absolute top-2 left-2">
                            <div className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                              {item.type}
                            </div>
                          </div>
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-medium">{item.name}</h3>
                          <p className="text-sm text-gray-600">{item.location}</p>
                        </CardContent>
                      </Card>
                    </TooltipTrigger>
                    <TooltipContent side="left" className="w-80 p-4">
                      <p className="font-medium">Saved Places</p>
                      <p className="text-sm mt-1">Keep track of accommodations, attractions, and restaurants you're interested in or have already visited.</p>
                    </TooltipContent>
                  </Tooltip>
                ) : (
                  <Card className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                    <div className="h-40 relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <div className={`bg-white px-2 py-1 rounded-full font-medium text-sm flex items-center ${
                          item.safetyScore >= 90 ? 'text-green-600' : 
                          item.safetyScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          <Shield className="h-4 w-4 mr-1" />
                          {item.safetyScore}
                        </div>
                      </div>
                      <div className="absolute top-2 left-2">
                        <div className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                          {item.type}
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-gray-600">{item.location}</p>
                    </CardContent>
                  </Card>
                )}
              </TooltipProvider>
            ))}
          </div>
        </section>
        
        {/* Recommended For You */}
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold">Recommended For You</h2>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-primary flex items-center"
              onClick={() => navigate("/search")}
            >
              <span>Explore more</span>
              <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendations.map((recommendation) => (
              <Card 
                key={recommendation.id}
                className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/destination/${recommendation.id}`)}
              >
                <div className="h-40 relative">
                  <img
                    src={recommendation.image}
                    alt={recommendation.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <div className={`bg-white px-2 py-1 rounded-full font-medium text-sm flex items-center ${
                      recommendation.safetyScore >= 90 ? 'text-green-600' : 
                      recommendation.safetyScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      <Shield className="h-4 w-4 mr-1" />
                      {recommendation.safetyScore}
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-medium">{recommendation.name}</h3>
                  <p className="text-sm text-gray-600">{recommendation.country}</p>
                  <p className="text-xs text-primary mt-2 italic">
                    {recommendation.reason}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Safety Tip */}
        <section>
          <TooltipProvider>
            {showTooltips ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Card className="border-l-4 border-primary">
                    <CardContent className="p-4 flex items-start">
                      <AlertTriangle className="h-5 w-5 text-primary mr-4 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-medium mb-1">Safety Tip</h3>
                        <p className="text-gray-700">{safetyTips[currentTip]}</p>
                      </div>
                    </CardContent>
                  </Card>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="w-80 p-4">
                  <p className="font-medium">Daily Safety Tips</p>
                  <p className="text-sm mt-1">We provide rotating safety tips to help keep you informed and prepared during your travels.</p>
                </TooltipContent>
              </Tooltip>
            ) : (
              <Card className="border-l-4 border-primary">
                <CardContent className="p-4 flex items-start">
                  <AlertTriangle className="h-5 w-5 text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-medium mb-1">Safety Tip</h3>
                    <p className="text-gray-700">{safetyTips[currentTip]}</p>
                  </div>
                </CardContent>
              </Card>
            )}
          </TooltipProvider>
        </section>
      </main>
      
      {/* Navigation Bar */}
      <DashboardNavigation />
    </div>
  );
};

export default Dashboard;
