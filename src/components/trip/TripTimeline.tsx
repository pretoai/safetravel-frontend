
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { Calendar, Clock, MapPin } from "lucide-react";
import { SavedTrip, tripStorageService } from "@/services/tripStorageService";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function TripTimeline() {
  const [pastTrips, setPastTrips] = useState<SavedTrip[]>([]);
  const [currentTrips, setCurrentTrips] = useState<SavedTrip[]>([]);
  const [upcomingTrips, setUpcomingTrips] = useState<SavedTrip[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Load trips on component mount
    loadTrips();
  }, []);

  const loadTrips = () => {
    setPastTrips(tripStorageService.getPastTrips());
    setCurrentTrips(tripStorageService.getCurrentTrips());
    setUpcomingTrips(tripStorageService.getUpcomingTrips());
  };

  const handleViewTrip = (tripId: string) => {
    // Navigate to the trip details page
    navigate(`/trip-details/${tripId}`);
  };

  const handleEditTrip = (tripId: string) => {
    // Navigate to trip planning with the selected trip ID
    navigate(`/trip-planning?tripId=${tripId}`);
  };

  const handleDeleteTrip = (tripId: string) => {
    if (confirm("Are you sure you want to delete this trip?")) {
      tripStorageService.deleteTrip(tripId);
      loadTrips(); // Reload trips after deletion
    }
  };

  const getSafetyBadgeVariant = (safetyScore?: number) => {
    if (!safetyScore) return "secondary";
    if (safetyScore >= 85) return "default";
    if (safetyScore >= 70) return "secondary";
    return "destructive";
  };

  const renderTripCard = (trip: SavedTrip) => (
    <Card key={trip.id} className="mb-4 hover:shadow-md transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>{trip.name}</CardTitle>
            <CardDescription>{trip.description}</CardDescription>
          </div>
          {trip.safetyScore && (
            <Badge variant={getSafetyBadgeVariant(trip.safetyScore)}>
              Safety: {trip.safetyScore}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>
              {format(new Date(trip.startDate), "MMM d, yyyy")} - {format(new Date(trip.endDate), "MMM d, yyyy")}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{trip.destinations.map(d => d.name).join(", ")}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>Last modified: {format(new Date(trip.lastModified), "MMM d, yyyy")}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline" size="sm" onClick={() => handleViewTrip(trip.id)}>
          View
        </Button>
        <Button variant="outline" size="sm" onClick={() => handleEditTrip(trip.id)}>
          Edit
        </Button>
        <Button variant="destructive" size="sm" onClick={() => handleDeleteTrip(trip.id)}>
          Delete
        </Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="my-6 space-y-4">
      <h2 className="text-2xl font-bold">My Trips</h2>
      
      <Tabs defaultValue="current">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="current">
            Current Trips{" "}
            {currentTrips.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {currentTrips.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            Upcoming Trips{" "}
            {upcomingTrips.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {upcomingTrips.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="past">
            Past Trips{" "}
            {pastTrips.length > 0 && (
              <Badge variant="secondary" className="ml-2">
                {pastTrips.length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="current" className="mt-4">
          {currentTrips.length > 0 ? (
            currentTrips.map(renderTripCard)
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No current trips found.</p>
              <Button 
                className="mt-4" 
                onClick={() => navigate("/trip-planning")}
              >
                Plan a Trip
              </Button>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="upcoming" className="mt-4">
          {upcomingTrips.length > 0 ? (
            upcomingTrips.map(renderTripCard)
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No upcoming trips found.</p>
              <Button 
                className="mt-4" 
                onClick={() => navigate("/trip-planning")}
              >
                Plan a Trip
              </Button>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="past" className="mt-4">
          {pastTrips.length > 0 ? (
            pastTrips.map(renderTripCard)
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <p>No past trips found.</p>
              <Button 
                className="mt-4" 
                onClick={() => navigate("/trip-planning")}
              >
                Plan a Trip
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
