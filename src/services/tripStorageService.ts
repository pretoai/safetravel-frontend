
import { toast } from "@/hooks/use-toast";
import { Destination } from "./destinationService";

export interface TripDay {
  date: string; // ISO string
  day: number;
}

export interface ItineraryItem {
  id: string;
  type: "accommodation" | "activity" | "transportation";
  title: string;
  time: string;
  duration: string;
  location: string;
  notes: string;
  safetyScore: number;
  dayIndex: number; // Which day this belongs to
}

export interface SavedTrip {
  id: string;
  name: string;
  description: string;
  startDate: string; // ISO string
  endDate: string; // ISO string
  destinations: Destination[];
  days: TripDay[];
  itineraryItems: ItineraryItem[];
  lastModified: string; // ISO string
  safetyScore?: number;
  shared?: boolean;
}

const STORAGE_KEY = "savedTrips";

export const tripStorageService = {
  // Get all saved trips
  getAllTrips: (): SavedTrip[] => {
    try {
      const tripsJson = localStorage.getItem(STORAGE_KEY);
      return tripsJson ? JSON.parse(tripsJson) : [];
    } catch (error) {
      console.error("Error loading trips:", error);
      return [];
    }
  },
  
  // Get a trip by ID
  getTripById: (id: string): SavedTrip | null => {
    const trips = tripStorageService.getAllTrips();
    return trips.find(trip => trip.id === id) || null;
  },
  
  // Get past trips (end date is before current date)
  getPastTrips: (): SavedTrip[] => {
    const trips = tripStorageService.getAllTrips();
    const now = new Date();
    return trips.filter(trip => new Date(trip.endDate) < now)
      .sort((a, b) => new Date(b.endDate).getTime() - new Date(a.endDate).getTime());
  },
  
  // Get current trips (start date is before or today and end date is after or today)
  getCurrentTrips: (): SavedTrip[] => {
    const trips = tripStorageService.getAllTrips();
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // Start of today
    
    return trips.filter(trip => 
      new Date(trip.startDate) <= today && new Date(trip.endDate) >= today
    ).sort((a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime());
  },
  
  // Get upcoming trips (start date is after current date)
  getUpcomingTrips: (): SavedTrip[] => {
    const trips = tripStorageService.getAllTrips();
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()); // Start of today
    
    return trips.filter(trip => new Date(trip.startDate) > today)
      .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  },
  
  // Save a new trip or update existing one
  saveTrip: (trip: SavedTrip): boolean => {
    try {
      const trips = tripStorageService.getAllTrips();
      const existingIndex = trips.findIndex(t => t.id === trip.id);
      
      // Update the last modified timestamp
      const updatedTrip = {
        ...trip,
        lastModified: new Date().toISOString()
      };
      
      if (existingIndex >= 0) {
        // Update existing trip
        trips[existingIndex] = updatedTrip;
      } else {
        // Add new trip
        trips.push(updatedTrip);
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(trips));
      
      toast({
        title: "Trip saved",
        description: "Your trip has been saved successfully.",
      });
      return true;
    } catch (error) {
      console.error("Error saving trip:", error);
      
      toast({
        title: "Error saving trip",
        description: "There was a problem saving your trip. Please try again.",
        variant: "destructive",
      });
      return false;
    }
  },
  
  // Delete a trip by ID
  deleteTrip: (id: string): boolean => {
    try {
      const trips = tripStorageService.getAllTrips();
      const filteredTrips = trips.filter(trip => trip.id !== id);
      
      if (filteredTrips.length === trips.length) {
        // No trip was deleted
        return false;
      }
      
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filteredTrips));
      
      toast({
        title: "Trip deleted",
        description: "Your trip has been deleted.",
      });
      return true;
    } catch (error) {
      console.error("Error deleting trip:", error);
      return false;
    }
  },
  
  // Share a trip (in a real app this would generate a shareable link)
  shareTrip: (trip: SavedTrip): string => {
    // In a real app, this would create a sharing link or send via email
    // Here we'll just simulate the process
    
    // Update the trip to mark it as shared
    const updatedTrip = {
      ...trip,
      shared: true
    };
    
    tripStorageService.saveTrip(updatedTrip);
    
    // Generate a fake share link
    const shareLink = `https://safetravel.app/shared-trip/${trip.id}`;
    
    // Copy to clipboard
    navigator.clipboard.writeText(shareLink).catch(err => {
      console.error("Could not copy text: ", err);
    });
    
    toast({
      title: "Trip shared",
      description: "Share link copied to clipboard!",
    });
    
    return shareLink;
  }
};
