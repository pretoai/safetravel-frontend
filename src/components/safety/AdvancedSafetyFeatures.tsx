import React, { useState } from "react";
import { Bell, CloudRain, CloudSnow, CloudSun, Check, Shield, AlertTriangle, Umbrella } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { format } from "date-fns";

interface WeatherAlert {
  id: string;
  type: "rain" | "snow" | "extreme" | "sunny";
  severity: "low" | "medium" | "high";
  description: string;
  date: string;
  location: string;
}

interface AccommodationVerification {
  id: string;
  name: string;
  status: "verified" | "pending" | "concerns";
  safetyScore: number;
  features: string[];
}

const AdvancedSafetyFeatures: React.FC = () => {
  const [alertsEnabled, setAlertsEnabled] = useState(true);
  const [weatherAlertsEnabled, setWeatherAlertsEnabled] = useState(true);
  const [verificationEnabled, setVerificationEnabled] = useState(true);
  
  const [weatherAlerts, setWeatherAlerts] = useState<WeatherAlert[]>([
    {
      id: "weather-1",
      type: "rain",
      severity: "medium",
      description: "Heavy rainfall expected in Paris on May 17th",
      date: "2025-05-17",
      location: "Paris, France"
    },
    {
      id: "weather-2",
      type: "extreme",
      severity: "high",
      description: "Unusually high temperatures in Rome during your visit",
      date: "2025-05-20",
      location: "Rome, Italy"
    }
  ]);
  
  const [accommodations, setAccommodations] = useState<AccommodationVerification[]>([
    {
      id: "accom-1",
      name: "Grand Hotel Paris",
      status: "verified",
      safetyScore: 95,
      features: ["24/7 Security", "Safe Neighborhood", "In-room Safe", "Female Staff Available"]
    },
    {
      id: "accom-2",
      name: "Roman Holiday B&B",
      status: "concerns",
      safetyScore: 68,
      features: ["In-room Safe"]
    }
  ]);

  // Handler for dismissing weather alerts
  const dismissWeatherAlert = (alertId: string) => {
    setWeatherAlerts(weatherAlerts.filter(alert => alert.id !== alertId));
    
    toast({
      title: "Alert dismissed",
      description: "The weather alert has been removed from your list",
    });
  };

  // Function to get weather icon based on type
  const getWeatherIcon = (type: string) => {
    switch (type) {
      case "rain":
        return <CloudRain className="h-4 w-4" />;
      case "snow":
        return <CloudSnow className="h-4 w-4" />;
      case "sunny":
        return <CloudSun className="h-4 w-4" />;
      case "extreme":
        return <AlertTriangle className="h-4 w-4" />;
      default:
        return <CloudSun className="h-4 w-4" />;
    }
  };

  // Function to get alert color based on severity
  const getAlertColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-blue-50 border-blue-200 text-blue-800";
      case "medium":
        return "bg-amber-50 border-amber-200 text-amber-800";
      case "high":
        return "bg-red-50 border-red-200 text-red-800";
      default:
        return "bg-gray-50 border-gray-200 text-gray-800";
    }
  };

  // Function to get safety score color
  const getSafetyScoreColor = (score: number) => {
    if (score >= 90) return "bg-green-500";
    if (score >= 80) return "bg-green-400";
    if (score >= 70) return "bg-yellow-400";
    if (score >= 60) return "bg-yellow-500";
    if (score >= 50) return "bg-orange-500";
    return "bg-red-500";
  };

  // Function to update verification status
  const requestVerification = (accommodationId: string) => {
    setAccommodations(
      accommodations.map((acc) =>
        acc.id === accommodationId
          ? { ...acc, status: "pending" }
          : acc
      )
    );

    toast({
      title: "Verification requested",
      description: "We'll verify this accommodation and update its safety status",
    });
  };

  return (
    <div className="space-y-6">
      {/* Real-time Safety Alerts */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center">
              <Bell className="mr-2 h-5 w-5 text-primary" />
              Real-time Safety Alerts
            </h2>
            <Switch 
              checked={alertsEnabled} 
              onCheckedChange={setAlertsEnabled} 
              id="alerts-enabled"
            />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500 mb-4">
            Receive instant notifications about safety concerns in your planned destinations.
          </p>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Bell className="h-4 w-4 mr-2 text-primary" />
                <Label htmlFor="general-alerts" className="text-sm">General Safety Alerts</Label>
              </div>
              <Switch id="general-alerts" checked={alertsEnabled} onCheckedChange={setAlertsEnabled} />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <AlertTriangle className="h-4 w-4 mr-2 text-amber-500" />
                <Label htmlFor="emergency-alerts" className="text-sm">Emergency Alerts</Label>
              </div>
              <Switch id="emergency-alerts" defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Shield className="h-4 w-4 mr-2 text-blue-500" />
                <Label htmlFor="area-alerts" className="text-sm">Neighborhood Safety Updates</Label>
              </div>
              <Switch id="area-alerts" checked={alertsEnabled} onCheckedChange={setAlertsEnabled} />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Weather & Environmental Safety */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center">
              <Umbrella className="mr-2 h-5 w-5 text-blue-500" />
              Weather & Environmental Safety
            </h2>
            <Switch 
              checked={weatherAlertsEnabled} 
              onCheckedChange={setWeatherAlertsEnabled} 
              id="weather-enabled"
            />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500 mb-4">
            Weather conditions can impact your safety. Stay informed about current and forecasted conditions.
          </p>

          {weatherAlertsEnabled && (
            <div className="space-y-3 mt-4">
              <h3 className="text-sm font-medium">Weather Alerts for Your Trip</h3>
              
              {weatherAlerts.length > 0 ? (
                <div className="space-y-2">
                  {weatherAlerts.map((alert) => (
                    <div 
                      key={alert.id} 
                      className={`border rounded-md p-3 flex justify-between items-center ${getAlertColor(alert.severity)}`}
                    >
                      <div className="flex items-center gap-2">
                        {getWeatherIcon(alert.type)}
                        <div>
                          <p className="text-sm font-medium">{alert.description}</p>
                          <p className="text-xs">
                            {alert.location} • {format(new Date(alert.date), "MMM dd, yyyy")}
                          </p>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-7 w-7"
                        onClick={() => dismissWeatherAlert(alert.id)}
                      >
                        <Check className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-4 text-sm text-gray-500">
                  No weather alerts for your current itinerary
                </div>
              )}
              
              <div className="flex justify-end">
                <Button variant="outline" className="text-sm" size="sm">
                  View detailed forecast
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Accommodation Verification */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center">
              <Check className="mr-2 h-5 w-5 text-green-500" />
              Accommodation Safety Verification
            </h2>
            <Switch 
              checked={verificationEnabled} 
              onCheckedChange={setVerificationEnabled} 
              id="verification-enabled"
            />
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-500 mb-4">
            Our system verifies accommodations for security features and safety standards.
          </p>

          {verificationEnabled && (
            <div className="space-y-4">
              <h3 className="text-sm font-medium">Your Accommodations</h3>
              
              {accommodations.map((accommodation) => (
                <div key={accommodation.id} className="border rounded-md overflow-hidden">
                  <div className="p-3 border-b bg-gray-50 flex justify-between items-center">
                    <h4 className="font-medium">{accommodation.name}</h4>
                    <Badge 
                      variant={accommodation.status === "verified" ? "default" : 
                              accommodation.status === "pending" ? "outline" : "destructive"}
                    >
                      {accommodation.status === "verified" ? "Verified" : 
                       accommodation.status === "pending" ? "Verification Pending" : "Safety Concerns"}
                    </Badge>
                  </div>
                  
                  <div className="p-3">
                    <div className="mb-3">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs font-medium">Safety Score</p>
                        <p className="text-xs font-bold">{accommodation.safetyScore}/100</p>
                      </div>
                      <Progress 
                        value={accommodation.safetyScore} 
                        max={100}
                        className="h-2"
                      />
                    </div>
                    
                    <div className="mb-3">
                      <p className="text-xs font-medium mb-2">Safety Features</p>
                      <div className="flex flex-wrap gap-1">
                        {accommodation.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    {accommodation.status !== "verified" && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full text-xs mt-2"
                        onClick={() => requestVerification(accommodation.id)}
                        disabled={accommodation.status === "pending"}
                      >
                        {accommodation.status === "pending" ? "Verification in Progress" : "Request Verification"}
                      </Button>
                    )}
                  </div>
                </div>
              ))}

              <div className="text-xs text-gray-500">
                <Shield className="inline h-3 w-3 mr-1" />
                Verified accommodations have passed our safety checks for woman travelers
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AdvancedSafetyFeatures;
