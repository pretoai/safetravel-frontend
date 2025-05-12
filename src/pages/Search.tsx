
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search as SearchIcon, MapPin, List, Map as MapIcon, Filter, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import DashboardNavigation from "@/components/dashboard/DashboardNavigation";

// Mock data for destinations
const mockDestinations = [
  { 
    id: "1", 
    name: "Barcelona", 
    country: "Spain", 
    image: "https://source.unsplash.com/random/300x200/?barcelona", 
    safetyScore: 92,
    description: "Known for its art and architecture. The Sagrada Família and other modernist landmarks designed by Antoni Gaudí dot the city.",
    tags: ["Urban", "Beach", "Nightlife"]
  },
  { 
    id: "2", 
    name: "Tokyo", 
    country: "Japan", 
    image: "https://source.unsplash.com/random/300x200/?tokyo", 
    safetyScore: 95,
    description: "A bustling capital that mixes the ultramodern and the traditional, from neon-lit skyscrapers to historic temples.",
    tags: ["Urban", "Cultural", "Food"]
  },
  { 
    id: "3", 
    name: "Kyoto", 
    country: "Japan", 
    image: "https://source.unsplash.com/random/300x200/?kyoto", 
    safetyScore: 94,
    description: "Famous for its numerous classical Buddhist temples, gardens, imperial palaces, Shinto shrines and traditional wooden houses.",
    tags: ["Cultural", "Historical", "Temples"]
  },
  { 
    id: "4", 
    name: "Paris", 
    country: "France", 
    image: "https://source.unsplash.com/random/300x200/?paris", 
    safetyScore: 87,
    description: "Known worldwide for the Louvre Museum, Notre-Dame cathedral, and the Eiffel tower. The city has a reputation of being romantic.",
    tags: ["Urban", "Cultural", "Food"]
  },
  { 
    id: "5", 
    name: "Bali", 
    country: "Indonesia", 
    image: "https://source.unsplash.com/random/300x200/?bali", 
    safetyScore: 89,
    description: "Famous for its volcanic mountains, history, art, and beaches. A popular destination for both adventure travelers and those in need of a little relaxation.",
    tags: ["Beach", "Nature", "Spiritual"]
  },
];

const Search = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState(mockDestinations);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  
  // Available filter tags
  const allTags = ["Urban", "Beach", "Cultural", "Food", "Nightlife", "Nature", "Historical", "Temples", "Spiritual"];
  
  // Handle search submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) {
      setResults(mockDestinations);
      return;
    }
    
    // Filter destinations by search query
    const filteredResults = mockDestinations.filter(
      destination => 
        destination.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        destination.country.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    setResults(filteredResults);
    
    toast({
      title: `Search results for "${searchQuery}"`,
      description: `Found ${filteredResults.length} destinations`,
    });
  };
  
  // Handle filter toggle
  const toggleFilter = (tag: string) => {
    if (activeFilters.includes(tag)) {
      setActiveFilters(activeFilters.filter(filter => filter !== tag));
    } else {
      setActiveFilters([...activeFilters, tag]);
    }
  };
  
  // Clear all filters
  const clearFilters = () => {
    setActiveFilters([]);
  };
  
  // Apply filters to results
  const filteredResults = activeFilters.length > 0 
    ? results.filter(destination => 
        destination.tags.some(tag => activeFilters.includes(tag))
      )
    : results;
    
  // Handle destination selection
  const viewDestination = (id: string) => {
    // In a real app, this would navigate to a detailed view for the destination
    toast({
      title: "Destination selected",
      description: "In a complete app, this would navigate to a destination detail page.",
    });
    
    // This is a placeholder for future navigation
    // navigate(`/destination/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => navigate("/dashboard")}
              className="text-gray-600 hover:text-primary"
            >
              <X className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold">Search Destinations</h1>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative">
          <Input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cities, countries, or regions..." 
            className="pl-10 py-6 rounded-xl pr-16" 
          />
          <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <Button 
            type="submit"
            size="sm" 
            className="absolute right-2 top-2"
          >
            Search
          </Button>
        </form>
        
        {/* View Toggle & Filters */}
        <div className="flex justify-between items-center">
          <div className="flex space-x-2">
            <Button 
              variant={viewMode === "list" ? "default" : "outline"} 
              size="sm"
              onClick={() => setViewMode("list")}
              className="flex items-center"
            >
              <List className="h-4 w-4 mr-1" />
              List
            </Button>
            <Button 
              variant={viewMode === "map" ? "default" : "outline"} 
              size="sm"
              onClick={() => setViewMode("map")}
              className="flex items-center"
            >
              <MapIcon className="h-4 w-4 mr-1" />
              Map
            </Button>
          </div>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="flex items-center"
            onClick={() => {
              toast({
                title: "Filter options",
                description: "Filter options would appear in a drawer or dialog",
              });
            }}
          >
            <Filter className="h-4 w-4 mr-1" />
            Filters
          </Button>
        </div>
        
        {/* Active Filters */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm text-gray-600">Active filters:</span>
            {activeFilters.map(filter => (
              <Badge 
                key={filter} 
                variant="secondary"
                className="flex items-center gap-1 cursor-pointer"
                onClick={() => toggleFilter(filter)}
              >
                {filter}
                <X className="h-3 w-3" />
              </Badge>
            ))}
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearFilters}
              className="text-xs text-primary h-7"
            >
              Clear all
            </Button>
          </div>
        )}
        
        {/* Results View */}
        <Tabs defaultValue="list" value={viewMode} onValueChange={(value) => setViewMode(value as "list" | "map")}>
          <TabsContent value="list" className="mt-0">
            <div className="space-y-4">
              {filteredResults.length > 0 ? (
                filteredResults.map(destination => (
                  <Card 
                    key={destination.id}
                    className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => viewDestination(destination.id)}
                  >
                    <div className="flex h-32 md:h-40">
                      <div className="w-1/3 relative">
                        <img
                          src={destination.image}
                          alt={destination.name}
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2">
                          <Badge className={`${
                            destination.safetyScore >= 90 ? 'bg-green-500' : 
                            destination.safetyScore >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                          } text-white`}>
                            Safety: {destination.safetyScore}
                          </Badge>
                        </div>
                      </div>
                      <CardContent className="w-2/3 p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium text-lg">{destination.name}</h3>
                            <p className="text-sm text-gray-600">{destination.country}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{destination.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {destination.tags.map(tag => (
                            <Badge 
                              key={tag} 
                              variant="outline" 
                              className={`text-xs ${activeFilters.includes(tag) ? 'bg-primary/10 border-primary/30' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFilter(tag);
                              }}
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-gray-600">No destinations found matching your criteria.</p>
                  <Button 
                    variant="link" 
                    onClick={() => {
                      setSearchQuery('');
                      setActiveFilters([]);
                      setResults(mockDestinations);
                    }}
                  >
                    Clear search and filters
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="map" className="mt-0">
            <div className="bg-gray-200 rounded-lg h-[50vh] flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Map view would be displayed here</p>
                <p className="text-sm text-gray-500">Showing {filteredResults.length} destinations</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      
      {/* Navigation Bar */}
      <DashboardNavigation />
    </div>
  );
};

export default Search;
