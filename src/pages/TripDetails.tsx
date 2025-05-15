
import React, { useState, useEffect } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { format, parseISO, differenceInDays } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Clock,
  MapPin,
  Shield,
  Activity,
  Bed,
  Car,
  ArrowLeft,
  Share,
  Edit,
  Download,
  Star
} from "lucide-react";

import { SavedTrip, tripStorageService, ItineraryItem } from "@/services/tripStorageService";
import { Destination, destinationService, generateSafetyReportPDF } from "@/services/destinationService";
import { DateRangePickerField } from "@/components/trip/DateRangePickerField";
import { toast } from "@/hooks/use-toast";

const TripDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<SavedTrip | null>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [loading, setLoading] = useState({
    trip: true,
    export: false
  });

  useEffect(() => {
    if (!id) {
      toast({
        title: "Trip not found",
        description: "The requested trip could not be found.",
        variant: "destructive"
      });
      navigate("/trip-history");
      return;
    }

    // Load trip data
    const tripData = tripStorageService.getTripById(id);
    if (!tripData) {
      toast({
        title: "Trip not found",
        description: "The requested trip could not be found.",
        variant: "destructive"
      });
      navigate("/trip-history");
      return;
    }

    setTrip(tripData);
    setLoading(prev => ({ ...prev, trip: false }));
  }, [id, navigate]);

  const handleEdit = () => {
    navigate(`/trip-planning?tripId=${id}`);
  };

  const handleShare = () => {
    if (!trip) return;
    tripStorageService.shareTrip(trip);
  };

  const handleExportSafetyReport = async () => {
    if (!trip) return;
    
    setLoading(prev => ({ ...prev, export: true }));
    
    try {
      const pdfUrl = await generateSafetyReportPDF(
        trip.name,
        trip.destinations,
        { overall: trip.safetyScore || 0, accommodation: 85, transportation: 82, activities: 88, areas: 79 }
      );
      
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = `${trip.name.replace(/\s+/g, '-').toLowerCase()}-safety-report.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      setTimeout(() => URL.revokeObjectURL(pdfUrl), 100);
      
      toast({
        title: "Report generated",
        description: "Your safety report has been downloaded."
      });
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast({
        title: "Error generating report",
        description: "Could not generate the safety report. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(prev => ({ ...prev, export: false }));
    }
  };

  const renderOverviewTab = () => {
    if (!trip) return null;
    
    const duration = differenceInDays(
      new Date(trip.endDate),
      new Date(trip.startDate)
    ) + 1;
    
    return (
      <div className="space-y-6">
        {/* Trip Summary */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Duration</h3>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="text-lg font-medium">{duration} days</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Dates</h3>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <span className="text-lg font-medium">
                    {format(new Date(trip.startDate), "MMM d")} - {format(new Date(trip.endDate), "MMM d, yyyy")}
                  </span>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Safety Score</h3>
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <Badge variant={trip.safetyScore && trip.safetyScore >= 80 ? "default" : "destructive"} 
                    className="text-lg px-3 py-1 rounded-full">
                    {trip.safetyScore || "N/A"}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Destinations */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Destinations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {trip.destinations.map(destination => (
                <div 
                  key={destination.id} 
                  className="flex items-start space-x-4 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => navigate(`/destination/${destination.id}`)}
                >
                  <div className="w-12 h-12 bg-primary-100 rounded-md flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{destination.name}</h3>
                    <p className="text-sm text-muted-foreground">{destination.country}</p>
                    <div className="flex items-center mt-1">
                      <Shield className="h-3 w-3 text-primary mr-1" />
                      <span className="text-xs text-muted-foreground">Safety: {destination.safetyScore}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        {/* Description */}
        {trip.description && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Trip Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{trip.description}</p>
            </CardContent>
          </Card>
        )}
      </div>
    );
  };

  const renderItineraryTab = () => {
    if (!trip) return null;
    
    // Group itinerary items by day
    const itemsByDay = trip.days.map((day, index) => {
      const dayItems = trip.itineraryItems.filter(item => item.dayIndex === index);
      return {
        day,
        items: dayItems
      };
    });
    
    const getTypeIcon = (type: string) => {
      switch (type) {
        case "accommodation": return <Bed className="h-4 w-4" />;
        case "activity": return <Activity className="h-4 w-4" />;
        case "transportation": return <Car className="h-4 w-4" />;
        default: return null;
      }
    };
    
    return (
      <div className="space-y-8">
        {itemsByDay.map((dayData, index) => (
          <Card key={index} className="border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle>
                Day {dayData.day.day} - {format(parseISO(dayData.day.date), "EEEE, MMMM d, yyyy")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {dayData.items.length > 0 ? (
                <div className="relative pl-6 border-l-2 border-gray-200 space-y-6">
                  {dayData.items.map((item, itemIndex) => (
                    <div key={item.id} className="relative">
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
                            
                            <Badge variant="outline" className="flex items-center gap-1">
                              <Shield className="h-3 w-3" />
                              <span className={`text-xs ${item.safetyScore >= 80 ? 'text-green-600' : 'text-amber-600'}`}>
                                {item.safetyScore}
                              </span>
                            </Badge>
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
                          
                          {item.notes && (
                            <div className="mt-2 text-sm text-gray-600 border-t pt-2">
                              {item.notes}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No activities planned for this day.
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        
        {itemsByDay.length === 0 || itemsByDay.every(day => day.items.length === 0) ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No itinerary items have been added to this trip yet.</p>
            <Button 
              variant="outline"
              className="mt-4"
              onClick={handleEdit}
            >
              Add Itinerary Items
            </Button>
          </div>
        ) : null}
      </div>
    );
  };

  const renderSafetyTab = () => {
    if (!trip) return null;
    
    // For demonstration, using some sample safety scores
    const safetyScores = {
      overall: trip.safetyScore || 80,
      accommodation: 85,
      transportation: 82,
      activities: 88,
      areas: 79
    };
    
    const getColorForSafetyScore = (score: number) => {
      if (score >= 90) return "bg-green-500";
      if (score >= 80) return "bg-green-400";
      if (score >= 70) return "bg-yellow-400";
      if (score >= 60) return "bg-yellow-500";
      if (score >= 50) return "bg-orange-500";
      return "bg-red-500";
    };
    
    return (
      <div className="space-y-6">
        {/* Overall Safety Score */}
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Safety Analysis</CardTitle>
            <CardDescription>
              Safety assessment for your trip destinations and activities
            </CardDescription>
          </CardHeader>
          <CardContent>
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
            
            {/* Export Options */}
            <div className="mt-6 flex justify-end">
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={handleExportSafetyReport}
                disabled={loading.export}
              >
                <Download className="h-4 w-4" />
                {loading.export ? "Generating..." : "Export Safety Report"}
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Link to full safety analysis */}
        <Card>
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-medium">Detailed Safety Analysis</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  View comprehensive safety data for all your destinations
                </p>
              </div>
              <Button 
                variant="default"
                onClick={() => navigate("/safety-analysis", { 
                  state: { destinations: trip.destinations.map(d => d.id) } 
                })}
              >
                View Analysis
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderAccommodationTab = () => {
    if (!trip) return null;
    
    // Filter accommodation items
    const accommodationItems = trip.itineraryItems.filter(
      item => item.type === "accommodation"
    );
    
    return (
      <div className="space-y-6">
        {accommodationItems.length > 0 ? (
          accommodationItems.map((item) => {
            const dayInfo = trip.days[item.dayIndex];
            
            return (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex justify-between">
                    <CardTitle>{item.title}</CardTitle>
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Shield className="h-3 w-3" />
                      <span className={`text-xs ${item.safetyScore >= 80 ? 'text-green-600' : 'text-amber-600'}`}>
                        Safety: {item.safetyScore}
                      </span>
                    </Badge>
                  </div>
                  <CardDescription>
                    {dayInfo && format(parseISO(dayInfo.date), "MMMM d, yyyy")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Location</h4>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Duration</h4>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{item.duration}</span>
                      </div>
                    </div>
                  </div>
                  
                  {item.notes && (
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Notes</h4>
                      <p className="text-sm text-gray-600">{item.notes}</p>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-end gap-2 border-t pt-4">
                  <Button variant="outline" size="sm">View Details</Button>
                </CardFooter>
              </Card>
            );
          })
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No accommodations have been added to this trip yet.</p>
            <Button 
              variant="outline"
              className="mt-4"
              onClick={handleEdit}
            >
              Add Accommodations
            </Button>
          </div>
        )}
      </div>
    );
  };

  const renderActivitiesTab = () => {
    if (!trip) return null;
    
    // Filter activity items
    const activityItems = trip.itineraryItems.filter(
      item => item.type === "activity"
    );
    
    return (
      <div className="space-y-6">
        {activityItems.length > 0 ? (
          activityItems.map((item) => {
            const dayInfo = trip.days[item.dayIndex];
            
            return (
              <Card key={item.id}>
                <CardHeader>
                  <div className="flex justify-between">
                    <CardTitle>{item.title}</CardTitle>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Shield className="h-3 w-3" />
                        <span className={`text-xs ${item.safetyScore >= 80 ? 'text-green-600' : 'text-amber-600'}`}>
                          Safety: {item.safetyScore}
                        </span>
                      </Badge>
                    </div>
                  </div>
                  <CardDescription>
                    {dayInfo && format(parseISO(dayInfo.date), "MMMM d, yyyy")} • {item.time}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Location</h4>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-primary" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Duration</h4>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{item.duration}</span>
                      </div>
                    </div>
                  </div>
                  
                  {item.notes && (
                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-muted-foreground mb-1">Notes</h4>
                      <p className="text-sm text-gray-600">{item.notes}</p>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-end gap-2 border-t pt-4">
                  <Button variant="outline" size="sm">View Details</Button>
                </CardFooter>
              </Card>
            );
          })
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <p>No activities have been added to this trip yet.</p>
            <Button 
              variant="outline"
              className="mt-4"
              onClick={handleEdit}
            >
              Add Activities
            </Button>
          </div>
        )}
      </div>
    );
  };

  if (loading.trip) {
    return (
      <div className="container mx-auto px-4 py-6 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-500">Loading trip details...</p>
        </div>
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-4">Trip Not Found</h1>
        <p className="mb-6">The requested trip could not be found.</p>
        <Button onClick={() => navigate("/trip-history")}>
          Back to Trip History
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost"
            size="icon"
            onClick={() => navigate("/trip-history")}
            className="mr-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-3xl font-bold">{trip.name}</h1>
        </div>
        
        <div className="flex items-center gap-2">
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={handleShare}
          >
            <Share className="h-4 w-4" />
            <span>Share</span>
          </Button>
          <Button 
            className="flex items-center gap-2"
            onClick={handleEdit}
          >
            <Edit className="h-4 w-4" />
            <span>Edit Trip</span>
          </Button>
        </div>
      </div>
      
      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
          <TabsTrigger value="safety">Safety</TabsTrigger>
          <TabsTrigger value="accommodation">Accommodation</TabsTrigger>
          <TabsTrigger value="activities">Activities</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="space-y-6">
          {renderOverviewTab()}
        </TabsContent>
        
        <TabsContent value="itinerary" className="space-y-6">
          {renderItineraryTab()}
        </TabsContent>
        
        <TabsContent value="safety" className="space-y-6">
          {renderSafetyTab()}
        </TabsContent>
        
        <TabsContent value="accommodation" className="space-y-6">
          {renderAccommodationTab()}
        </TabsContent>
        
        <TabsContent value="activities" className="space-y-6">
          {renderActivitiesTab()}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TripDetails;
