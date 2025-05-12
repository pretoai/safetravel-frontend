
import React, { useState } from "react";
import { 
  Shield, MapPin, AlertTriangle, CheckCircle, Clock3, 
  CircleAlert, CircleCheck, Info, PieChart,
  MapIcon, User, Star, ChevronRight, ChevronDown, Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "@/hooks/use-toast";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import {
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  RadarChart as RechartsRadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from "recharts";
import { 
  Accordion, 
  AccordionItem, 
  AccordionTrigger, 
  AccordionContent 
} from "@/components/ui/accordion";

// Safety metric types
type SafetyIndicator = {
  name: string;
  score: number;
  color: string;
  icon: React.ReactNode;
  description: string;
  details: string;
  recommendations: string[];
  dayTimeScore?: number;
  nightTimeScore?: number;
};

type TimeBasedScore = {
  hour: number;
  score: number;
  name: string;
};

type SafetyDataPoint = {
  metric: string;
  score: number;
  fill: string;
};

// Chart data
const safetyRadarData: SafetyDataPoint[] = [
  { metric: "Overall", score: 87, fill: "#9b87f5" },
  { metric: "Walkability", score: 82, fill: "#9b87f5" },
  { metric: "Transport", score: 92, fill: "#9b87f5" },
  { metric: "Harassment", score: 76, fill: "#9b87f5" },
  { metric: "Petty Crime", score: 85, fill: "#9b87f5" },
  { metric: "Medical Access", score: 94, fill: "#9b87f5" }
];

// Sample safety indicators
const safetyIndicators: SafetyIndicator[] = [
  {
    name: "Walkability",
    score: 82,
    color: "bg-yellow-500",
    icon: <MapPin className="h-5 w-5" />,
    description: "Walking safety during day and night",
    details: "Most areas are safe during daylight hours. Exercise caution in certain neighborhoods after dark. Main tourist areas are well-patrolled and have good lighting.",
    recommendations: [
      "Stick to well-lit main streets after dark",
      "Use trusted ride services for late night travel",
      "Travel in groups when exploring less populated areas"
    ],
    dayTimeScore: 92,
    nightTimeScore: 72
  },
  {
    name: "Public Transport",
    score: 92,
    color: "bg-green-500",
    icon: <MapIcon className="h-5 w-5" />,
    description: "Safety on public transportation systems",
    details: "Public transportation is generally very safe and reliable. Metro and buses are monitored with security cameras and are well-maintained. Late night services have additional security personnel.",
    recommendations: [
      "Use official metro and bus services",
      "Keep valuable items secure when using crowded transportation",
      "Consider ride-sharing apps during late hours for direct routes"
    ],
    dayTimeScore: 96,
    nightTimeScore: 88
  },
  {
    name: "Harassment Level",
    score: 76,
    color: "bg-yellow-500",
    icon: <AlertTriangle className="h-5 w-5" />,
    description: "Frequency and severity of street harassment",
    details: "Verbal harassment occasionally occurs, particularly in crowded tourist areas. Physical harassment is rare but reported incidents have occurred in nightlife districts.",
    recommendations: [
      "Firmly reject unwanted attention",
      "Use local phrases to discourage persistent approaches",
      "Seek assistance from shop owners or other women if feeling uncomfortable"
    ],
    dayTimeScore: 85,
    nightTimeScore: 67
  },
  {
    name: "Petty Crime",
    score: 85,
    color: "bg-green-500",
    icon: <AlertTriangle className="h-5 w-5" />,
    description: "Risk of pickpocketing and minor theft",
    details: "Pickpocketing and bag-snatching occur in crowded tourist areas and public transportation. Violent crime targeting tourists is rare.",
    recommendations: [
      "Use anti-theft bags or inside pockets for valuables",
      "Avoid displaying expensive jewelry or electronics",
      "Keep a copy of important documents separate from originals"
    ],
    dayTimeScore: 88,
    nightTimeScore: 82
  },
  {
    name: "Medical Access",
    score: 94,
    color: "bg-green-500",
    icon: <CheckCircle className="h-5 w-5" />,
    description: "Availability and quality of medical services",
    details: "High quality medical facilities are readily available with English-speaking staff in most major hospitals. Pharmacies are well-stocked and many are open 24 hours.",
    recommendations: [
      "Ensure travel insurance covers medical emergencies",
      "Save the address of the nearest hospital to your accommodation",
      "Keep a list of any medications and allergies on your phone"
    ],
    dayTimeScore: 94,
    nightTimeScore: 94
  }
];

// Generate time-based data
const generateTimeBasedData = (): TimeBasedScore[] => {
  return Array.from({ length: 24 }, (_, i) => {
    // Safety generally decreases at night
    let score;
    if (i >= 9 && i <= 17) { // Daytime (9am-5pm)
      score = 85 + Math.floor(Math.random() * 10);
    } else if ((i >= 6 && i < 9) || (i > 17 && i <= 20)) { // Morning/Evening
      score = 75 + Math.floor(Math.random() * 10);
    } else { // Night
      score = 65 + Math.floor(Math.random() * 15);
    }
    
    let name;
    if (i < 12) name = `${i}am`;
    else if (i === 12) name = "12pm";
    else name = `${i-12}pm`;
    
    return { hour: i, score, name };
  });
};

const timeBasedData = generateTimeBasedData();

// Component for visualizing a single safety metric
const SafetyMetric: React.FC<{ indicator: SafetyIndicator }> = ({ indicator }) => {
  return (
    <AccordionItem value={indicator.name}>
      <AccordionTrigger className="hover:bg-gray-50 px-4 rounded-lg">
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-3">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${indicator.score >= 90 ? 'bg-green-100' : indicator.score >= 75 ? 'bg-yellow-100' : 'bg-red-100'}`}>
              {indicator.icon}
            </div>
            <div className="text-left">
              <h3 className="font-medium">{indicator.name}</h3>
              <p className="text-xs text-gray-500">{indicator.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className={`px-2 py-1 rounded-full text-sm font-medium ${
              indicator.score >= 90 ? 'bg-green-100 text-green-700' : 
              indicator.score >= 75 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
            }`}>
              {indicator.score}
            </div>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">
        <div className="space-y-4">
          {/* Detail explanation */}
          <div className="text-sm text-gray-700">{indicator.details}</div>
          
          {/* Day/Night comparison if available */}
          {indicator.dayTimeScore && indicator.nightTimeScore && (
            <div className="grid grid-cols-2 gap-4 my-3">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Daytime Safety</span>
                  <span className={`font-medium ${
                    indicator.dayTimeScore >= 90 ? 'text-green-600' : 
                    indicator.dayTimeScore >= 75 ? 'text-yellow-600' : 'text-red-600'
                  }`}>{indicator.dayTimeScore}</span>
                </div>
                <Progress 
                  value={indicator.dayTimeScore} 
                  className={`h-2 ${
                    indicator.dayTimeScore >= 90 ? 'bg-green-100' : 
                    indicator.dayTimeScore >= 75 ? 'bg-yellow-100' : 'bg-red-100'
                  }`}
                />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>Nighttime Safety</span>
                  <span className={`font-medium ${
                    indicator.nightTimeScore >= 90 ? 'text-green-600' : 
                    indicator.nightTimeScore >= 75 ? 'text-yellow-600' : 'text-red-600'
                  }`}>{indicator.nightTimeScore}</span>
                </div>
                <Progress 
                  value={indicator.nightTimeScore} 
                  className={`h-2 ${
                    indicator.nightTimeScore >= 90 ? 'bg-green-100' : 
                    indicator.nightTimeScore >= 75 ? 'bg-yellow-100' : 'bg-red-100'
                  }`}
                />
              </div>
            </div>
          )}
          
          {/* Recommendations */}
          <div>
            <h4 className="font-medium text-sm mb-2">Recommendations:</h4>
            <ul className="space-y-1">
              {indicator.recommendations.map((rec, i) => (
                <li key={i} className="flex text-sm">
                  <span className="text-primary mr-2">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Data source */}
          <div className="flex items-center text-xs text-gray-500 mt-2">
            <Info className="h-3 w-3 mr-1" />
            <span>Data from official reports and 200+ verified traveler reviews</span>
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};

// Time-based safety visualization component
const TimeBasedSafety: React.FC = () => {
  const [currentHour, setCurrentHour] = useState<number>(14); // Default to 2pm
  
  const handleTimeChange = (value: number[]) => {
    setCurrentHour(value[0]);
  };
  
  // Get current safety score
  const currentTimeData = timeBasedData.find(data => data.hour === currentHour);
  const currentScore = currentTimeData?.score || 85;
  
  // Format time for display
  const formatTime = (hour: number): string => {
    if (hour === 0) return "12am";
    if (hour < 12) return `${hour}am`;
    if (hour === 12) return "12pm";
    return `${hour - 12}pm`;
  };
  
  return (
    <div className="bg-white rounded-lg p-4 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-700 flex items-center">
          <Clock3 className="h-4 w-4 mr-2" />
          Safety by Time of Day
        </h3>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                <Info className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs max-w-[200px]">
                Safety scores vary throughout the day. Use this slider to see how safety changes over time.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      
      <div className="h-[120px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RechartsBarChart data={timeBasedData}>
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 10 }} 
              interval={3}
            />
            <YAxis 
              domain={[50, 100]} 
              tick={{ fontSize: 10 }}
              width={25}
            />
            <ChartTooltip
              content={<ChartTooltipContent />}
            />
            <Bar 
              dataKey="score" 
              fill="#9b87f5"
              radius={[4, 4, 0, 0]}
              isAnimationActive={false}
            />
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
      
      <div className="space-y-4">
        <Slider 
          defaultValue={[14]} 
          max={23} 
          step={1} 
          min={0}
          onValueChange={handleTimeChange}
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>12 AM</span>
          <span>6 AM</span>
          <span>12 PM</span>
          <span>6 PM</span>
          <span>11 PM</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${
              currentScore >= 90 ? 'bg-green-100 text-green-700' : 
              currentScore >= 75 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
            }`}>
              <span className="font-semibold">{currentScore}</span>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium">Safety at {formatTime(currentHour)}</p>
              <p className="text-xs text-gray-500">
                {currentHour >= 9 && currentHour < 17 
                  ? "Generally safe for all activities" 
                  : currentHour >= 6 && currentHour < 9
                  ? "Morning transition - generally safe"
                  : currentHour >= 17 && currentHour < 21
                  ? "Evening - moderate caution advised"
                  : "Night - extra vigilance recommended"}
              </p>
            </div>
          </div>
          <div>
            {currentHour >= 21 || currentHour < 6 ? (
              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                Extra Caution
              </Badge>
            ) : currentHour >= 9 && currentHour < 17 ? (
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                Safest Time
              </Badge>
            ) : (
              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                Moderate Caution
              </Badge>
            )}
          </div>
        </div>
      </div>
      
      <div className="text-xs text-gray-500 mt-4 flex items-center">
        <CircleAlert className="h-3 w-3 mr-1 text-amber-500" />
        <span>Based on verified local reports and official crime statistics</span>
      </div>
    </div>
  );
};

// Safety radar chart component
const SafetyRadarChart: React.FC = () => {
  const [chartType, setChartType] = useState<'radar' | 'bar'>('radar');
  
  return (
    <Card className="shadow-sm">
      <CardContent className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-medium flex items-center">
            <Shield className="h-5 w-5 mr-2" />
            Safety Comparison
          </h3>
          <div className="flex space-x-2">
            <Button 
              variant={chartType === 'radar' ? 'default' : 'outline'} 
              size="sm" 
              className="h-8 text-xs"
              onClick={() => setChartType('radar')}
            >
              <PieChart className="h-3 w-3 mr-1" />
              Radar
            </Button>
            <Button 
              variant={chartType === 'bar' ? 'default' : 'outline'} 
              size="sm" 
              className="h-8 text-xs"
              onClick={() => setChartType('bar')}
            >
              <PieChart className="h-3 w-3 mr-1" />
              Bar
            </Button>
          </div>
        </div>
        
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'radar' ? (
              <RechartsRadarChart data={safetyRadarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="metric" tick={{ fontSize: 12 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Radar 
                  name="Safety Score" 
                  dataKey="score" 
                  stroke="#9b87f5" 
                  fill="#9b87f5" 
                  fillOpacity={0.5} 
                />
                <Legend />
                <ChartTooltip content={<ChartTooltipContent />} />
              </RechartsRadarChart>
            ) : (
              <RechartsBarChart data={safetyRadarData} layout="vertical">
                <XAxis type="number" domain={[0, 100]} />
                <YAxis type="category" dataKey="metric" width={100} />
                <Bar dataKey="score" fill="#9b87f5" radius={[0, 4, 4, 0]} />
                <ChartTooltip content={<ChartTooltipContent />} />
              </RechartsBarChart>
            )}
          </ResponsiveContainer>
        </div>
        
        <div className="text-xs text-gray-500 flex items-center mt-2">
          <CircleCheck className="h-3 w-3 mr-1 text-green-500" />
          <span>Verified by 300+ female travelers and local experts</span>
        </div>
      </CardContent>
    </Card>
  );
};

// Main component for Safety Analysis Screen
const SafetyAnalysisScreen: React.FC = () => {
  const [showSourceInfo, setShowSourceInfo] = useState(false);
  const [safetyMode, setSafetyMode] = useState<'standard' | 'enhanced'>('standard');
  
  const handleToggleSafetyMode = () => {
    setSafetyMode(safetyMode === 'standard' ? 'enhanced' : 'standard');
    toast({
      title: `${safetyMode === 'standard' ? 'Enhanced' : 'Standard'} Safety Mode Activated`,
      description: safetyMode === 'standard' 
        ? "Showing more detailed safety information and recommendations" 
        : "Showing standard safety overview"
    });
  };
  
  const handleShowSourceInfo = () => {
    setShowSourceInfo(!showSourceInfo);
  };
  
  const handleSaveAnalysis = () => {
    toast({
      title: "Safety Analysis Saved",
      description: "This safety analysis has been saved to your profile"
    });
  };
  
  // Calculate overall score (average of all indicators)
  const overallScore = Math.round(
    safetyIndicators.reduce((sum, indicator) => sum + indicator.score, 0) / safetyIndicators.length
  );
  
  return (
    <div className="pb-20 space-y-6">
      {/* Header */}
      <div className="bg-white py-4 px-5 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <h2 className="text-xl font-semibold flex items-center">
          <Shield className="h-5 w-5 mr-2" />
          Safety Analysis
        </h2>
        <div className="flex space-x-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={handleShowSourceInfo}
          >
            <Info className="h-4 w-4 mr-1" />
            <span className="hidden sm:inline">Data Sources</span>
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleToggleSafetyMode}
          >
            {safetyMode === 'standard' ? (
              <>
                <AlertTriangle className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Enhanced Mode</span>
              </>
            ) : (
              <>
                <Shield className="h-4 w-4 mr-1" />
                <span className="hidden sm:inline">Standard Mode</span>
              </>
            )}
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleSaveAnalysis}
          >
            <Star className="h-4 w-4" />
            <span className="hidden sm:inline ml-1">Save</span>
          </Button>
        </div>
      </div>
      
      {/* Data Sources Info - Conditionally Displayed */}
      {showSourceInfo && (
        <Card className="mx-4 shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-medium mb-2 flex items-center">
              <Info className="h-4 w-4 mr-2" />
              Safety Data Sources
            </h3>
            <div className="text-sm space-y-2">
              <p>Safety data for this destination is compiled from multiple verified sources:</p>
              <ul className="space-y-1">
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Official crime statistics (updated monthly)</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>300+ verified reviews from female travelers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Local women's safety organization reports</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-2">•</span>
                  <span>Real-time safety alerts and incident reports</span>
                </li>
              </ul>
              <p className="text-xs text-gray-500 mt-4">Last updated: 3 days ago</p>
            </div>
          </CardContent>
        </Card>
      )}
      
      {/* Overall Safety Score */}
      <div className="mx-4">
        <Card className="shadow-sm overflow-hidden">
          <div className="bg-gradient-to-r from-purple-50 to-teal-50 p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Overall Safety Score</h3>
                <p className="text-sm text-gray-600">Based on comprehensive analysis</p>
              </div>
              <div className={`h-20 w-20 rounded-full flex items-center justify-center text-2xl font-bold ${
                overallScore >= 90 ? 'bg-green-100 text-green-700' : 
                overallScore >= 75 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
              }`}>
                {overallScore}
              </div>
            </div>
            
            <div className="mt-3">
              <div className="flex justify-between text-sm mb-1">
                <span>Safety Rating</span>
                <span>
                  {overallScore >= 90 ? 'Very Safe' : 
                  overallScore >= 80 ? 'Safe' : 
                  overallScore >= 70 ? 'Moderately Safe' : 
                  overallScore >= 60 ? 'Exercise Caution' : 'Not Recommended'}
                </span>
              </div>
              <Progress 
                value={overallScore} 
                className="h-2.5"
                indicatorClassName={`${
                  overallScore >= 90 ? 'bg-green-500' : 
                  overallScore >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                }`}
              />
            </div>
          </div>
          
          <CardContent className="p-4">
            <div className="space-y-4">
              <p className="text-sm">
                This destination is generally <span className="font-medium">safe for female travelers</span> with proper precautions. 
                Exercise standard safety practices, particularly at night in certain areas. 
                Public transportation is reliable and safe during regular hours.
              </p>
              
              {safetyMode === 'enhanced' && (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                  <h4 className="text-sm font-medium text-amber-800 flex items-center">
                    <AlertTriangle className="h-4 w-4 mr-2 text-amber-500" />
                    Key Safety Considerations
                  </h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li className="flex items-start">
                      <span className="text-amber-500 mr-2">•</span>
                      <span>Exercise extra caution in the southern districts after dark</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-500 mr-2">•</span>
                      <span>Be aware of pickpocketing in major tourist areas and transportation hubs</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-amber-500 mr-2">•</span>
                      <span>Consider guided tours when visiting remote areas</span>
                    </li>
                  </ul>
                </div>
              )}
              
              <div className="flex items-center justify-between">
                <div className="flex items-center text-xs text-gray-500">
                  <Clock3 className="h-3 w-3 mr-1" />
                  <span>Updated 3 days ago</span>
                </div>
                <div className="flex items-center">
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                    <CircleCheck className="h-3 w-3 mr-1" />
                    Preto Verified
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Time-based Safety Analysis */}
      <div className="mx-4">
        <TimeBasedSafety />
      </div>
      
      {/* Safety Visualization */}
      <div className="mx-4">
        <SafetyRadarChart />
      </div>
      
      {/* Detailed Safety Indicators */}
      <div className="mx-4">
        <h3 className="text-lg font-semibold mb-3">Safety Indicators</h3>
        <Accordion type="single" collapsible className="space-y-2">
          {safetyIndicators.map((indicator) => (
            <SafetyMetric key={indicator.name} indicator={indicator} />
          ))}
        </Accordion>
      </div>
      
      {/* Safety Recommendations */}
      <div className="mx-4">
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-medium mb-3 flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-green-500" />
              Personalized Safety Recommendations
            </h3>
            <div className="space-y-3">
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <h4 className="text-sm font-medium text-green-800">General Recommendations</h4>
                <ul className="mt-2 space-y-1 text-sm">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    <span>Register your trip with your embassy or consulate</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    <span>Keep digital and physical copies of important documents</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    <span>Share your itinerary with a trusted contact</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    <span>Consider travel insurance with emergency evacuation coverage</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                <h4 className="text-sm font-medium text-purple-800">For Female Solo Travelers</h4>
                <ul className="mt-2 space-y-1 text-sm">
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span>Consider female-only accommodations in this destination</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span>Use transportation apps that allow you to share your journey</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span>Connect with local women's travel groups for meetups</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-500 mr-2">•</span>
                    <span>Schedule check-ins with friends or family</span>
                  </li>
                </ul>
              </div>
              
              {safetyMode === 'enhanced' && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <h4 className="text-sm font-medium text-blue-800">Cultural Context</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      <span>Research local customs regarding dress codes and behavior</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      <span>Learn basic phrases in the local language</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      <span>Understand appropriate responses to unwanted attention</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>
            
            <div className="mt-4 flex justify-between">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => toast({
                  title: "Emergency Services",
                  description: "Local emergency services information has been copied to your clipboard"
                })}
              >
                <Phone className="h-4 w-4 mr-2" />
                Emergency Contacts
              </Button>
              <Button 
                onClick={() => toast({
                  title: "Safety Report Exported",
                  description: "A PDF of this safety analysis has been saved to your downloads"
                })}
              >
                <ChevronRight className="h-4 w-4" />
                Export Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SafetyAnalysisScreen;
