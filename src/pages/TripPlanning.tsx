import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { 
  ArrowLeft, 
  Calendar, 
  Edit, 
  Trash, 
  Plus, 
  MapPin, 
  Clock, 
  Shield, 
  Download, 
  Share,
  Save,
  Car,
  Bed,
  Activity
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import { ChartContainer } from "@/components/ui/chart";
import CollaborativeFeatures from "@/components/collaborative/CollaborativeFeatures";
import SafetyBuddySystem from "@/components/safety/SafetyBuddySystem";

// Define chart configuration
const chartConfig = {
  accommodation: {
    color: "#3b82f6", // blue
    label: "Accommodation"
  },
  activity: {
    color: "#22c55e", // green
    label: "Activity"
  },
  transportation: {
    color: "#f59e0b", // amber
    label: "Transportation"
  },
  safety: {
    color: "#9b87f5", // purple
    label: "Safety Score"
  }
};

const TripPlanning = () => {
  const navigate = useNavigate();
  const [tripName, setTripName] = useState("");
  const [tripDescription, setTripDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [destinations, setDestinations] = useState<any[]>([]);
  const [currentDestination, setCurrentDestination] = useState("");
  const [activeTab, setActiveTab] = useState("plan");
  const [itineraryItems, setItineraryItems] = useState<any[]>([]);
  const [itemType, setItemType] = useState("accommodation");
  const [selectedDay, setSelectedDay] = useState(0);

  // Sample safety scores for demonstration
  const safetyScores = {
    overall: 87,
    accommodation: 90,
    transportation: 83,
    activities: 85,
    areas: 82
  };

  const mockDays = [
    { date: "2025-05-15", day: 1 },
    { date: "2025-05-16", day: 2 },
    { date: "2025-05-17", day: 3 },
  ];

  const addDestination = () => {
    if (currentDestination.trim() === "") return;
    
    setDestinations([
      ...destinations, 
      { 
        id: Date.now().toString(), 
        name: currentDestination,
        safetyScore: Math.floor(Math.random() * 30) + 70 // Random score between 70-100
      }
    ]);
    
    setCurrentDestination("");
    
    toast({
      title: "Destination added",
      description: `${currentDestination} has been added to your trip.`,
    });
  };

  const removeDestination = (id: string) => {
    setDestinations(destinations.filter(dest => dest.id !== id));
    
    toast({
      title: "Destination removed",
      description: "The destination has been removed from your trip.",
    });
  };

  const getColorForSafetyScore = (score: number) => {
    if (score >= 90) return "bg-green-500";
    if (score >= 80) return "bg-green-400";
    if (score >= 70) return "bg-yellow-400";
    if (score >= 60) return "bg-yellow-500";
    if (score >= 50) return "bg-orange-500";
    return "bg-red-500";
  };

  const addItineraryItem = () => {
    const newItem = {
      id: Date.now().toString(),
      type: itemType,
      title: itemType === "accommodation" ? "Hotel Stay" : 
             itemType === "activity" ? "City Tour" : "Taxi Ride",
      time: "10:00 AM",
      duration: itemType === "accommodation" ? "Overnight" : "2 hours",
      location: "Location Name",
      notes: "",
      safetyScore: Math.floor(Math.random() * 20) + 80 // Random score between 80-100
    };

    setItineraryItems([...itineraryItems, newItem]);
    
    toast({
      title: "Item added",
      description: `A new ${itemType} has been added to your itinerary.`,
    });
  };

  const removeItineraryItem = (id: string) => {
    setItineraryItems(itineraryItems.filter(item => item.id !== id));
    
    toast({
      title: "Item removed",
      description: "The item has been removed from your itinerary.",
    });
  };

  const saveTrip = () => {
    // In a real app, this would save to the backend
    toast({
      title: "Trip saved",
      description: "Your trip has been saved.",
    });
  };

  const shareTrip = () => {
    toast({
      title: "Share your trip",
      description: "Sharing functionality would open here.",
    });
  };

  const exportTrip = () => {
    toast({
      title: "Export trip",
      description: "Your trip would be exported here.",
    });
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "accommodation": return <Bed className="h-4 w-4" />;
      case "activity": return <Activity className="h-4 w-4" />;
      case "transportation": return <Car className="h-4 w-4" />;
      default: return <Plus className="h-4 w-4" />;
    }
  };

  return (
    <ChartContainer config={chartConfig}>
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50 pb-16">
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
          <h1 className="text-xl font-semibold">Trip Planning</h1>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={saveTrip}
              title="Save trip"
            >
              <Save className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={shareTrip}
              title="Share trip"
            >
              <Share className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="container max-w-4xl mx-auto px-4 py-6">
          {/* Trip Creation Section */}
          <Card className="mb-6">
            <CardHeader className="pb-2">
              <h2 className="text-lg font-medium">Trip Details</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label htmlFor="tripName" className="block text-sm font-medium text-gray-700 mb-1">
                  Trip Name
                </label>
                <Input
                  id="tripName"
                  placeholder="Summer Vacation"
                  value={tripName}
                  onChange={(e) => setTripName(e.target.value)}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                    Start Date
                  </label>
                  <div className="relative">
                    <Calendar className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      id="startDate"
                      type="date"
                      placeholder="Start Date"
                      className="pl-10"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                    End Date
                  </label>
                  <div className="relative">
                    <Calendar className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      id="endDate"
                      type="date"
                      placeholder="End Date"
                      className="pl-10"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <label htmlFor="tripDescription" className="block text-sm font-medium text-gray-700 mb-1">
                  Trip Description (Optional)
                </label>
                <Textarea
                  id="tripDescription"
                  placeholder="Brief description of your trip"
                  value={tripDescription}
                  onChange={(e) => setTripDescription(e.target.value)}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
          
          {/* NEW: Collaborative Planning Features Section */}
          <Card className="mb-6">
            <CardContent className="py-5">
              <CollaborativeFeatures />
            </CardContent>
          </Card>
          
          {/* Destination Selection Section */}
          <Card className="mb-6">
            <CardHeader className="pb-2">
              <h2 className="text-lg font-medium">Destinations</h2>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <MapPin className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Add a destination"
                      className="pl-10"
                      value={currentDestination}
                      onChange={(e) => setCurrentDestination(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && addDestination()}
                    />
                  </div>
                  <Button onClick={addDestination}>
                    Add
                  </Button>
                </div>
                
                {destinations.length > 0 ? (
                  <div className="space-y-2 mt-4">
                    {destinations.map((dest) => (
                      <div 
                        key={dest.id} 
                        className="flex items-center justify-between p-3 bg-white rounded-md border shadow-sm"
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span>{dest.name}</span>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Shield className="h-4 w-4 text-primary" />
                            <span 
                              className={`text-xs font-medium px-2 py-0.5 rounded-full ${getColorForSafetyScore(dest.safetyScore)} text-white`}
                            >
                              {dest.safetyScore}
                            </span>
                          </div>
                          
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => removeDestination(dest.id)}
                            className="h-8 w-8"
                          >
                            <Trash className="h-4 w-4 text-red-500" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-gray-500">
                    No destinations added yet. Add your first destination above.
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          
          {/* Tabs for Planning & Analysis */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
            <TabsList className="grid grid-cols-3 mb-6">
              <TabsTrigger value="plan">Itinerary Builder</TabsTrigger>
              <TabsTrigger value="analysis">Safety Analysis</TabsTrigger>
              <TabsTrigger value="safety">Safety Buddies</TabsTrigger>
            </TabsList>
            
            {/* Itinerary Builder Tab */}
            <TabsContent value="plan" className="space-y-6">
              {/* Day Selection */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-medium">Day-by-Day Planning</h3>
                    {destinations.length > 0 && (
                      <Select value={selectedDay.toString()} onValueChange={(value) => setSelectedDay(parseInt(value))}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Select day" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockDays.map((day, index) => (
                            <SelectItem key={index} value={index.toString()}>
                              Day {day.day} - {format(new Date(day.date), 'MMM dd')}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent>
                  {destinations.length > 0 ? (
                    <div className="space-y-4">
                      {/* Item Type Selection */}
                      <div className="flex gap-2">
                        <Select value={itemType} onValueChange={setItemType}>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Item type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="accommodation">Accommodation</SelectItem>
                            <SelectItem value="activity">Activity</SelectItem>
                            <SelectItem value="transportation">Transportation</SelectItem>
                          </SelectContent>
                        </Select>
                        
                        <Button onClick={addItineraryItem} className="flex-shrink-0">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Item
                        </Button>
                      </div>
                      
                      {/* Timeline View */}
                      <div className="space-y-4 pt-4">
                        <h4 className="font-medium text-sm text-gray-500">
                          Day {mockDays[selectedDay].day} - {format(new Date(mockDays[selectedDay].date), 'MMMM dd, yyyy')}
                        </h4>
                        
                        {itineraryItems.length > 0 ? (
                          <div className="relative pl-6 border-l-2 border-gray-200 space-y-6">
                            {itineraryItems.map((item, index) => (
                              <div key={item.id} className="relative">
                                {/* Timeline dot */}
                                <div className={`absolute -left-[27px] w-4 h-4 rounded-full ${
                                  item.type === 'accommodation' ? 'bg-blue-500' : 
                                  item.type === 'activity' ? 'bg-green-500' : 'bg-amber-500'
                                }`}></div>
                                
                                <Card className="border-l-4" style={{ 
                                  borderLeftColor: item.type === 'accommodation' ? '#3b82f6' : 
                                                item.type === 'activity' ? '#22c55e' : '#f59e0b'
                                }}>
                                  <CardContent className="p-4">
                                    <div className="flex justify-between items-start mb-2">
                                      <div className="flex items-center gap-2">
                                        {getTypeIcon(item.type)}
                                        <span className="font-medium">{item.title}</span>
                                      </div>
                                      
                                      <div className="flex items-center gap-2">
                                        <Badge variant="outline" className="flex items-center gap-1">
                                          <Shield className="h-3 w-3" />
                                          <span className={`text-xs ${item.safetyScore >= 80 ? 'text-green-600' : 'text-amber-600'}`}>
                                            {item.safetyScore}
                                          </span>
                                        </Badge>
                                        
                                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => removeItineraryItem(item.id)}>
                                          <Trash className="h-4 w-4 text-red-500" />
                                        </Button>
                                      </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                                      <div className="flex items-center gap-1">
                                        <Clock className="h-3.5 w-3.5" />
                                        <span>{item.time}</span>
                                        {item.duration && <span>• {item.duration}</span>}
                                      </div>
                                      
                                      <div className="flex items-center gap-1">
                                        <MapPin className="h-3.5 w-3.5" />
                                        <span>{item.location}</span>
                                      </div>
                                    </div>
                                  </CardContent>
                                </Card>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-8 text-gray-500">
                            No items added to this day yet. Add your first item above.
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      Add destinations to your trip first to start planning your itinerary.
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Safety Analysis Tab */}
            <TabsContent value="analysis" className="space-y-6">
              <Card>
                <CardHeader className="pb-2">
                  <h3 className="text-lg font-medium">Trip Safety Analysis</h3>
                </CardHeader>
                <CardContent>
                  {destinations.length > 0 ? (
                    <div>
                      {/* Overall Safety Score */}
                      <div className="flex items-center justify-between mb-6 p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                        <div>
                          <h4 className="text-sm font-medium text-gray-500">Overall Trip Safety</h4>
                          <p className="text-2xl font-bold text-primary">{safetyScores.overall}%</p>
                        </div>
                        <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{
                          background: `conic-gradient(#8a2be2 ${safetyScores.overall * 3.6}deg, #f3f4f6 0deg)`
                        }}>
                          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                            <Shield className="h-6 w-6 text-primary" />
                          </div>
                        </div>
                      </div>
                      
                      {/* Category Safety Scores */}
                      <div className="space-y-4">
                        <h4 className="font-medium">Safety by Category</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {Object.entries(safetyScores).filter(([key]) => key !== 'overall').map(([category, score]) => (
                            <div key={category} className="flex items-center justify-between p-3 bg-white rounded-md border">
                              <div>
                                <div className="font-medium capitalize">{category}</div>
                                <div className="text-sm text-gray-500">
                                  {score >= 90 ? 'Excellent' : 
                                  score >= 80 ? 'Very Good' : 
                                  score >= 70 ? 'Good' : 
                                  score >= 60 ? 'Fair' : 'Needs Attention'}
                                </div>
                              </div>
                              <div className={`text-sm font-medium px-2 py-1 rounded-full ${getColorForSafetyScore(score)} text-white`}>
                                {score}%
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Safety Recommendations */}
                      <div className="mt-6">
                        <h4 className="font-medium mb-3">Safety Recommendations</h4>
                        
                        <Accordion type="single" collapsible className="w-full">
                          <AccordionItem value="item-1" className="border-l-4 border-l-amber-500 pl-2 mb-2">
                            <AccordionTrigger className="hover:no-underline">
                              <div className="flex items-center gap-2">
                                <Shield className="h-4 w-4 text-amber-500" />
                                <span>Late night transportation safety</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <p className="text-gray-600">
                                Consider using pre-arranged transportation for activities ending after 10pm. Your itinerary has a gap in transportation planning that could be addressed.
                              </p>
                              <Button variant="outline" className="mt-2 text-amber-600 border-amber-300 hover:bg-amber-50">
                                View Safe Options
                              </Button>
                            </AccordionContent>
                          </AccordionItem>
                          
                          <AccordionItem value="item-2" className="border-l-4 border-l-green-500 pl-2 mb-2">
                            <AccordionTrigger className="hover:no-underline">
                              <div className="flex items-center gap-2">
                                <Shield className="h-4 w-4 text-green-500" />
                                <span>Accommodation safety features</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <p className="text-gray-600">
                                Your selected accommodations have good safety ratings. Some properties offer 24-hour security and female-only floors which may enhance your comfort.
                              </p>
                            </AccordionContent>
                          </AccordionItem>
                          
                          <AccordionItem value="item-3" className="border-l-4 border-l-amber-500 pl-2">
                            <AccordionTrigger className="hover:no-underline">
                              <div className="flex items-center gap-2">
                                <Shield className="h-4 w-4 text-amber-500" />
                                <span>Area safety considerations</span>
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <p className="text-gray-600">
                                Some activities in your itinerary are in areas with moderate safety ratings. Consider scheduling these activities during daylight hours and traveling with a companion.
                              </p>
                              <Button variant="outline" className="mt-2 text-amber-600 border-amber-300 hover:bg-amber-50">
                                Review Area Safety
                              </Button>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </div>
                      
                      {/* Export Options */}
                      <div className="mt-6 flex justify-end">
                        <Button
                          variant="outline"
                          className="flex items-center gap-2"
                          onClick={exportTrip}
                        >
                          <Download className="h-4 w-4" />
                          Export Safety Report
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      Add destinations to your trip first to view safety analysis.
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* NEW: Safety Buddies Tab */}
            <TabsContent value="safety" className="space-y-6">
              <SafetyBuddySystem />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ChartContainer>
  );
};

export default TripPlanning;
