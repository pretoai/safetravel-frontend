
import { toast } from "@/hooks/use-toast";

// Types for our destination data
export interface Destination {
  id: string;
  name: string;
  country: string;
  safetyScore: number;
  safetyDetails: {
    accommodation: number;
    transportation: number;
    activities: number;
    areas: number;
  };
  description?: string;
  imageUrl?: string;
}

// Mock database of popular destinations
const popularDestinations: Destination[] = [
  {
    id: "dest-001",
    name: "Paris",
    country: "France",
    safetyScore: 85,
    safetyDetails: {
      accommodation: 88,
      transportation: 85,
      activities: 83,
      areas: 84
    },
    description: "The City of Light featuring iconic landmarks and rich culture.",
    imageUrl: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
  },
  {
    id: "dest-002",
    name: "Tokyo",
    country: "Japan",
    safetyScore: 92,
    safetyDetails: {
      accommodation: 94,
      transportation: 95,
      activities: 90,
      areas: 89
    },
    description: "A bustling metropolis blending ultramodern and traditional.",
    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf"
  },
  {
    id: "dest-003",
    name: "New York",
    country: "USA",
    safetyScore: 78,
    safetyDetails: {
      accommodation: 82,
      transportation: 75,
      activities: 80,
      areas: 75
    },
    description: "The Big Apple, known for its diverse culture and iconic skyline.",
    imageUrl: "https://images.unsplash.com/photo-1522083165195-3424ed129620"
  },
  {
    id: "dest-004",
    name: "Barcelona",
    country: "Spain",
    safetyScore: 83,
    safetyDetails: {
      accommodation: 85,
      transportation: 84,
      activities: 86,
      areas: 77
    },
    description: "A vibrant city known for its art, architecture, and beaches.",
    imageUrl: "https://images.unsplash.com/photo-1583422409516-2895a77efded"
  },
  {
    id: "dest-005",
    name: "Sydney",
    country: "Australia",
    safetyScore: 89,
    safetyDetails: {
      accommodation: 90,
      transportation: 88,
      activities: 92,
      areas: 86
    },
    description: "Harbor city known for its Opera House and beautiful beaches.",
    imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9"
  }
];

// Simulated API service
export const destinationService = {
  // Search destinations with an optional query
  searchDestinations: async (query: string): Promise<Destination[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    if (!query.trim()) {
      return popularDestinations.slice(0, 3); // Default suggestion
    }
    
    const normalizedQuery = query.toLowerCase().trim();
    return popularDestinations.filter(
      dest => dest.name.toLowerCase().includes(normalizedQuery) || 
              dest.country.toLowerCase().includes(normalizedQuery)
    );
  },
  
  // Get a destination by ID
  getDestinationById: async (id: string): Promise<Destination | null> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const destination = popularDestinations.find(dest => dest.id === id);
    return destination || null;
  },
  
  // Get safety analysis for multiple destinations
  getSafetyAnalysis: async (destinationIds: string[]): Promise<{
    overall: number;
    accommodation: number;
    transportation: number;
    activities: number;
    areas: number;
  }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Get all requested destinations
    const destinations = popularDestinations.filter(dest => 
      destinationIds.includes(dest.id)
    );
    
    if (destinations.length === 0) {
      return {
        overall: 0,
        accommodation: 0,
        transportation: 0,
        activities: 0,
        areas: 0
      };
    }
    
    // Calculate average scores across all destinations
    const overall = destinations.reduce((sum, dest) => sum + dest.safetyScore, 0) / destinations.length;
    
    const accommodation = destinations.reduce((sum, dest) => sum + dest.safetyDetails.accommodation, 0) / destinations.length;
    const transportation = destinations.reduce((sum, dest) => sum + dest.safetyDetails.transportation, 0) / destinations.length;
    const activities = destinations.reduce((sum, dest) => sum + dest.safetyDetails.activities, 0) / destinations.length;
    const areas = destinations.reduce((sum, dest) => sum + dest.safetyDetails.areas, 0) / destinations.length;
    
    return {
      overall: Math.round(overall),
      accommodation: Math.round(accommodation),
      transportation: Math.round(transportation),
      activities: Math.round(activities),
      areas: Math.round(areas)
    };
  }
};

// Helper to generate a download link for PDF report
export const generateSafetyReportPDF = async (
  tripName: string,
  destinations: Destination[],
  safetyScores: {
    overall: number;
    accommodation: number;
    transportation: number;
    activities: number;
    areas: number;
  }
): Promise<string> => {
  // In a real app, this would call a PDF generation service
  // Here we'll simulate the process
  
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // For demo purposes, we'll create a data URL that simulates a PDF download
  const pdfContent = `
    Trip Safety Report - ${tripName}
    Generated: ${new Date().toLocaleDateString()}
    
    Overall Safety Score: ${safetyScores.overall}%
    
    Destinations:
    ${destinations.map(d => `- ${d.name}, ${d.country} (Safety: ${d.safetyScore}%)`).join('\n')}
    
    Detailed Safety Scores:
    - Accommodation: ${safetyScores.accommodation}%
    - Transportation: ${safetyScores.transportation}%
    - Activities: ${safetyScores.activities}%
    - Areas: ${safetyScores.areas}%
  `;
  
  // Create a fake PDF link (in a real app this would be a real PDF)
  const blob = new Blob([pdfContent], { type: 'application/pdf' });
  const downloadUrl = URL.createObjectURL(blob);
  
  // In a real app, we'd return the URL to the actual generated PDF
  toast({
    title: "Safety Report Generated",
    description: "Your PDF report is ready to download.",
  });
  
  return downloadUrl;
};
