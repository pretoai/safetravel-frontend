
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { format, parseISO } from "date-fns";
import { DateRange } from "react-day-picker";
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
  Activity,
  Search,
  AlertTriangle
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
import { DateRangePickerField } from "@/components/trip/DateRangePickerField";
import TripCollaboration from "@/components/collaborative/TripCollaboration";
import EnhancedSafetyBuddies from "@/components/safety/EnhancedSafetyBuddies";
import { 
  destinationService, 
  Destination, 
  generateSafetyReportPDF 
} from "@/services/destinationService";
import { 
  tripStorageService, 
  SavedTrip, 
  TripDay, 
  ItineraryItem 
} from "@/services/tripStorageService";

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
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Destination[]>([]);
  const [searching, setSearching] = useState(false);
  const [activeTab, setActiveTab] = useState("plan");
  const [itineraryItems, setItineraryItems] = useState<ItineraryItem[]>([]);
  const [itemType, setItemType] = useState<"accommodation" | "activity" | "transportation">("accommodation");
  const [selectedDay, setSelectedDay] = useState(0);
  const [days, setDays] = useState<TripDay[]>([]);
  const [safetyScores, setSafetyScores] = useState({
    overall: 0,
    accommodation: 0,
    transportation: 0,
    activities: 0,
    areas: 0
  });
  const [errors, setErrors] = useState<{
    tripName?: string;
    dateRange?: string;
    destinations?: string;
  }>({});
  const [tripId, setTripId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<{
    search: boolean;
    save: boolean;
    safety: boolean;
    export: boolean;
  }>({
    search: false,
    save: false,
    safety: false,
    export: false
  });

  // Generate days when date range changes
  useEffect(() => {
    if (dateRange?.from && dateRange?.to) {
      const newDays: TripDay[] = [];
      const from = new Date(dateRange.from);
      const to = new Date(dateRange.to);
      
      let currentDay = 1;
      const current = new Date(from);
      
      while (current <= to) {
        newDays.push({
          date: current.toISOString().split('T')[0],
          day: currentDay
        });
        current.setDate(current.getDate() + 1);
        currentDay++;
      }
      
      setDays(newDays);
      
      // Reset selected day if it's out of range
      if (selectedDay >= newDays.length) {
        setSelectedDay(0);
      }
    }
  }, [dateRange]);
  
  // Update safety scores when destinations change
  useEffect(() => {
    const updateSafetyScores = async () => {
      if (destinations.length === 0) {
        setSafetyScores({
          overall: 0,
          accommodation: 0,
          transportation: 0,
          activities: 0,
          areas: 0
        });
        return;
      }
      
      setIsLoading(prev => ({ ...prev, safety: true }));
      
      try {
        const destinationIds = destinations.map(dest => dest.id);
        const scores = await destinationService.getSafetyAnalysis(destinationIds);
        setSafetyScores(scores);
      } catch (error) {
        console.error("Error fetching safety scores:", error);
        toast({
          title: "Error analyzing safety",
          description: "Could not fetch safety data for your destinations.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(prev => ({ ...prev, safety: false }));
      }
    };
    
    updateSafetyScores();
  }, [destinations]);

  // Search for destinations
  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsLoading(prev => ({ ...prev, search: true }));
    setSearching(true);
    
    try {
      const results = await destinationService.searchDestinations(searchQuery);
      setSearchResults(results);
    } catch (error) {
      console.error("Error searching destinations:", error);
      toast({
        title: "Search failed",
        description: "Could not search for destinations. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(prev => ({ ...prev, search: false }));
    }
  };

  // Add destination from search results
  const addDestination = (destination: Destination) => {
    // Check if destination already exists
    if (destinations.some(dest => dest.id === destination.id)) {
      toast({
        title: "Destination already added",
        description: `${destination.name} is already in your trip.`,
        variant: "destructive",
      });
      return;
    }
    
    setDestinations([...destinations, destination]);
    setSearchResults([]);
    setSearchQuery("");
    setSearching(false);
    
    toast({
      title: "Destination added",
      description: `${destination.name} has been added to your trip.`,
    });
    
    // Clear any previous destination error
    if (errors.destinations) {
      setErrors(prev => ({ ...prev, destinations: undefined }));
    }
  };

  // Remove destination
  const removeDestination = (id: string) => {
    setDestinations(destinations.filter(dest => dest.id !== id));
    
    toast({
      title: "Destination removed",
      description: "The destination has been removed from your trip.",
    });
  };

  // Add new itinerary item
  const addItineraryItem = () => {
    if (days.length === 0) {
      toast({
        title: "No trip dates",
        description: "Please select trip dates before adding itinerary items.",
        variant: "destructive",
      });
      return;
    }
    
    const newItem: ItineraryItem = {
      id: Date.now().toString(),
      type: itemType,
      title: itemType === "accommodation" ? "Hotel Stay" : 
             itemType === "activity" ? "City Tour" : "Taxi Ride",
      time: "10:00 AM",
      duration: itemType === "accommodation" ? "Overnight" : "2 hours",
      location: destinations.length > 0 ? destinations[0].name : "Location Name",
      notes: "",
      safetyScore: Math.floor(Math.random() * 20) + 80, // Random score between 80-100
      dayIndex: selectedDay
    };

    setItineraryItems([...itineraryItems, newItem]);
    
    toast({
      title: "Item added",
      description: `A new ${itemType} has been added to your itinerary.`,
    });
  };

  // Remove itinerary item
  const removeItineraryItem = (id: string) => {
    setItineraryItems(itineraryItems.filter(item => item.id !== id));
    
    toast({
      title: "Item removed",
      description: "The item has been removed from your itinerary.",
    });
  };

  // Format the safety score color
  const getColorForSafetyScore = (score: number) => {
    if (score >= 90) return "bg-green-500";
    if (score >= 80) return "bg-green-400";
    if (score >= 70) return "bg-yellow-400";
    if (score >= 60) return "bg-yellow-500";
    if (score >= 50) return "bg-orange-500";
    return "bg-red-500";
  };

  // Get icon for itinerary item type
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "accommodation": return <Bed className="h-4 w-4" />;
      case "activity": return <Activity className="h-4 w-4" />;
      case "transportation": return <Car className="h-4 w-4" />;
      default: return <Plus className="h-4 w-4" />;
    }
  };

  // Validate form before saving
  const validateForm = () => {
    const newErrors: {
      tripName?: string;
      dateRange?: string;
      destinations?: string;
    } = {};
    
    if (!tripName.trim()) {
      newErrors.tripName = "Trip name is required";
    }
    
    if (!dateRange?.from || !dateRange?.to) {
      newErrors.dateRange = "Trip dates are required";
    }
    
    if (destinations.length === 0) {
      newErrors.destinations = "At least one destination is required";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Save the trip
  const saveTrip = () => {
    if (!validateForm()) {
      toast({
        title: "Cannot save trip",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(prev => ({ ...prev, save: true }));
    
    try {
      // Create a unique ID for new trips
      const id = tripId || `trip-${Date.now()}`;
      
      const trip: SavedTrip = {
        id,
        name: tripName,
        description: tripDescription,
        startDate: dateRange!.from!.toISOString(),
        endDate: dateRange!.to!.toISOString(),
        destinations,
        days,
        itineraryItems,
        lastModified: new Date().toISOString(),
        safetyScore: safetyScores.overall
      };
      
      tripStorageService.saveTrip(trip);
      setTripId(id);
      
      toast({
        title: "Trip saved",
        description: "Your trip has been saved successfully.",
      });
    } catch (error) {
      console.error("Error saving trip:", error);
      toast({
        title: "Error saving trip",
        description: "There was a problem saving your trip. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(prev => ({ ...prev, save: false }));
    }
  };

  // Share the trip
  const shareTrip = () => {
    if (!tripId) {
      toast({
        title: "Save trip first",
        description: "Please save your trip before sharing.",
        variant: "destructive",
      });
      return;
    }
    
    const trip = tripStorageService.getTripById(tripId);
    if (!trip) {
      toast({
        title: "Trip not found",
        description: "The trip could not be found.",
        variant: "destructive",
      });
      return;
    }
    
    tripStorageService.shareTrip(trip);
  };

  // Generate and download PDF report
  const exportTrip = async () => {
    if (!validateForm()) {
      toast({
        title: "Cannot generate report",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(prev => ({ ...prev, export: true }));
    
    try {
      const pdfUrl = await generateSafetyReportPDF(
        tripName,
        destinations,
        safetyScores
      );
      
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = `${tripName.replace(/\s+/g, '-').toLowerCase()}-safety-report.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up the object URL to free memory
      setTimeout(() => URL.revokeObjectURL(pdfUrl), 100);
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        title: "Error generating report",
        description: "Could not generate the safety report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(prev => ({ ...prev, export: false }));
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
              disabled={isLoading.save}
            >
              <Save className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={shareTrip}
              title="Share trip"
              disabled={!tripId}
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
                  className={errors.tripName ? "border-red-500" : ""}
                />
                {errors.tripName && (
                  <p className="text-sm text-red-500 mt-1">{errors.tripName}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Trip Dates
                </label>
                <DateRangePickerField
                  dateRange={dateRange}
                  onDateRangeChange={setDateRange}
                  className={errors.dateRange ? "border border-red-500 rounded-md" : ""}
                />
                {errors.dateRange && (
                  <p className="text-sm text-red-500 mt-1">{errors.dateRange}</p>
                )}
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
          
          {/* Collaborative Features Section */}
          <Card className="mb-6">
            <CardHeader className="pb-2">
              <h2 className="text-lg font-medium">Collaborative Planning</h2>
            </CardHeader>
            <CardContent className="py-4">
              <TripCollaboration />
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
                    <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Search for a destination"
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                  </div>
                  <Button onClick={handleSearch} disabled={isLoading.search}>
                    {isLoading.search ? "Searching..." : "Search"}
                  </Button>
                </div>
                
                {/* Search Results */}
                {searching && searchResults.length > 0 && (
                  <div className="border rounded-md overflow-hidden shadow-sm">
                    <div className="bg-gray-50 px-4 py-2 border-b">
                      <h3 className="text-sm font-medium text-gray-700">Search Results</h3>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {searchResults.map((result) => (
                        <div 
                          key={result.id}
                          className="flex items-center justify-between p-3 hover:bg-gray-50 border-b last:border-0"
                        >
                          <div>
                            <div className="font-medium">{result.name}</div>
                            <div className="text-sm text-gray-500">{result.country}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="flex items-center gap-1">
                              <Shield className="h-4 w-4 text-primary" />
                              <span 
                                className={`text-xs font-medium px-2 py-0.5 rounded-full ${getColorForSafetyScore(result.safetyScore)} text-white`}
                              >
                                {result.safetyScore}
                              </span>
                            </div>
                            <Button 
                              variant="outline" 
                              size="sm"
                              onClick={() => addDestination(result)}
                            >
                              Add
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {searching && searchResults.length === 0 && (
                  <div className="text-center py-4 text-gray-500 border rounded-md">
                    No destinations found. Try a different search term.
                  </div>
                )}
                
                {errors.destinations && (
                  <div className="flex items-center gap-2 text-sm text-red-500">
                    <AlertTriangle className="h-4 w-4" />
                    <span>{errors.destinations}</span>
                  </div>
                )}
                
                {/* Selected Destinations */}
                {destinations.length > 0 ? (
                  <div className="space-y-2 mt-4">
                    <h3 className="text-sm font-medium text-gray-500">Selected Destinations</h3>
                    {destinations.map((dest) => (
                      <div 
                        key={dest.id} 
                        className="flex items-center justify-between p-3 bg-white rounded-md border shadow-sm"
                      >
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span>{dest.name}, {dest.country}</span>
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
                    No destinations added yet. Search and add your first destination above.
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
                    {days.length > 0 && (
                      <Select value={selectedDay.toString()} onValueChange={(value) => setSelectedDay(parseInt(value))}>
                        <SelectTrigger className="w-[180px]">
                          <SelectValue placeholder="Select day" />
                        </SelectTrigger>
                        <SelectContent>
                          {days.map((day, index) => (
                            <SelectItem key={index} value={index.toString()}>
                              Day {day.day} - {format(parseISO(day.date), 'MMM dd')}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </CardHeader>
                
                <CardContent>
                  {destinations.length > 0 && days.length > 0 ? (
                    <div className="space-y-4">
                      {/* Item Type Selection */}
                      <div className="flex gap-2">
                        <Select value={itemType} onValueChange={(value: "accommodation" | "activity" | "transportation") => setItemType(value)}>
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
                          Day {days[selectedDay].day} - {format(parseISO(days[selectedDay].date), 'MMMM dd, yyyy')}
                        </h4>
                        
                        {/* Filter items for the selected day */}
                        {itineraryItems.filter(item => item.dayIndex === selectedDay).length > 0 ? (
                          <div className="relative pl-6 border-l-2 border-gray-200 space-y-6">
                            {itineraryItems
                              .filter(item => item.dayIndex === selectedDay)
                              .map((item, index) => (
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
                  ) : destinations.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      Add destinations to your trip first to start planning your itinerary.
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      Set your trip dates to start planning your itinerary.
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
                      {isLoading.safety ? (
                        <div className="text-center py-8">
                          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
                          <p className="text-gray-500">Analyzing safety for your destinations...</p>
                        </div>
                      ) : (
                        <>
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
                              <AccordionItem value="item-1" className={`border-l-4 ${safetyScores.transportation < 80 ? 'border-l-amber-500' : 'border-l-green-500'} pl-2 mb-2`}>
                                <AccordionTrigger className="hover:no-underline">
                                  <div className="flex items-center gap-2">
                                    <Shield className={`h-4 w-4 ${safetyScores.transportation < 80 ? 'text-amber-500' : 'text-green-500'}`} />
                                    <span>Transportation safety</span>
                                  </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                  {safetyScores.transportation < 80 ? (
                                    <p className="text-gray-600">
                                      Consider using pre-arranged transportation for activities. Some areas in your destinations have moderate safety ratings for public transport.
                                    </p>
                                  ) : (
                                    <p className="text-gray-600">
                                      Your selected destinations have good transportation safety ratings. Public transportation is generally safe and reliable.
                                    </p>
                                  )}
                                  <Button variant="outline" className={`mt-2 ${safetyScores.transportation < 80 ? 'text-amber-600 border-amber-300 hover:bg-amber-50' : 'text-green-600 border-green-300 hover:bg-green-50'}`}>
                                    View Safe Options
                                  </Button>
                                </AccordionContent>
                              </AccordionItem>
                              
                              <AccordionItem value="item-2" className={`border-l-4 ${safetyScores.accommodation < 80 ? 'border-l-amber-500' : 'border-l-green-500'} pl-2 mb-2`}>
                                <AccordionTrigger className="hover:no-underline">
                                  <div className="flex items-center gap-2">
                                    <Shield className={`h-4 w-4 ${safetyScores.accommodation < 80 ? 'text-amber-500' : 'text-green-500'}`} />
                                    <span>Accommodation safety features</span>
                                  </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                  {safetyScores.accommodation < 80 ? (
                                    <p className="text-gray-600">
                                      Look for accommodations with 24-hour security and good reviews for safety. Some areas have lower accommodation safety scores.
                                    </p>
                                  ) : (
                                    <p className="text-gray-600">
                                      Your selected destinations have accommodations with good safety ratings. Many properties offer 24-hour security and enhanced safety features.
                                    </p>
                                  )}
                                </AccordionContent>
                              </AccordionItem>
                              
                              <AccordionItem value="item-3" className={`border-l-4 ${safetyScores.areas < 80 ? 'border-l-amber-500' : 'border-l-green-500'} pl-2`}>
                                <AccordionTrigger className="hover:no-underline">
                                  <div className="flex items-center gap-2">
                                    <Shield className={`h-4 w-4 ${safetyScores.areas < 80 ? 'text-amber-500' : 'text-green-500'}`} />
                                    <span>Area safety considerations</span>
                                  </div>
                                </AccordionTrigger>
                                <AccordionContent>
                                  {safetyScores.areas < 80 ? (
                                    <p className="text-gray-600">
                                      Some areas in your itinerary have moderate safety ratings. Consider scheduling activities during daylight hours and traveling with a companion.
                                    </p>
                                  ) : (
                                    <p className="text-gray-600">
                                      The areas you're visiting have good safety ratings. Still, it's always good practice to stay aware of your surroundings, especially in tourist areas.
                                    </p>
                                  )}
                                  <Button variant="outline" className={`mt-2 ${safetyScores.areas < 80 ? 'text-amber-600 border-amber-300 hover:bg-amber-50' : 'text-green-600 border-green-300 hover:bg-green-50'}`}>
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
                              disabled={isLoading.export}
                            >
                              <Download className="h-4 w-4" />
                              {isLoading.export ? "Generating..." : "Export Safety Report"}
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      Add destinations to your trip first to view safety analysis.
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Safety Buddies Tab */}
            <TabsContent value="safety" className="space-y-6">
              <EnhancedSafetyBuddies />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </ChartContainer>
  );
};

export default TripPlanning;
