import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search as SearchIcon, MapPin, Filter, Star, Lock, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "@/hooks/use-toast";
import DashboardNavigation from "@/components/dashboard/DashboardNavigation";

// Destination tier types
type DestinationTier = "premium" | "standard" | "emerging";

// Destination interface
interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  safetyScore: number;
  tier: DestinationTier;
  price: number;
  purchased?: boolean;
  daysRemaining?: number;
  tags: string[];
}

// Mock data for destinations
const destinations: Destination[] = [
  {
    id: "paris",
    name: "Paris",
    country: "France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGFyaXN8ZW58MHx8MHx8fDA%3D",
    safetyScore: 87,
    tier: "premium",
    price: 19.99,
    tags: ["europe", "city", "cultural"]
  },
  {
    id: "tokyo",
    name: "Tokyo",
    country: "Japan",
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dG9reW98ZW58MHx8MHx8fDA%3D",
    safetyScore: 92,
    tier: "premium",
    price: 24.99,
    purchased: true,
    daysRemaining: 43,
    tags: ["asia", "city", "modern"]
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    image: "https://images.unsplash.com/photo-1558005530-a7958896ec60?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGJhbGl8ZW58MHx8MHx8fDA%3D",
    safetyScore: 80,
    tier: "standard",
    price: 14.99,
    tags: ["asia", "beach", "tropical"]
  },
  {
    id: "barcelona",
    name: "Barcelona",
    country: "Spain",
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmFyY2Vsb25hfGVufDB8fDB8fHww",
    safetyScore: 85,
    tier: "standard",
    price: 14.99,
    tags: ["europe", "city", "beach"]
  },
  {
    id: "new-york",
    name: "New York City",
    country: "United States",
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG5ldyUyMHlvcmt8ZW58MHx8MHx8fDA%3D",
    safetyScore: 78,
    tier: "premium",
    price: 19.99,
    tags: ["north america", "city", "urban"]
  },
  {
    id: "lisbon",
    name: "Lisbon",
    country: "Portugal",
    image: "https://images.unsplash.com/photo-1580323956656-43f19682f73f?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bGlzYm9ufGVufDB8fDB8fHww",
    safetyScore: 90,
    tier: "standard",
    price: 12.99,
    purchased: true,
    daysRemaining: 28,
    tags: ["europe", "coastal", "cultural"]
  },
  {
    id: "chiang-mai",
    name: "Chiang Mai",
    country: "Thailand",
    image: "https://images.unsplash.com/photo-1598096969068-1fa03a07f4a3?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNoaWFuZyUyMG1haXxlbnwwfHwwfHx8MA%3D%3D",
    safetyScore: 88,
    tier: "emerging",
    price: 9.99,
    tags: ["asia", "cultural", "budget"]
  },
  {
    id: "mexico-city",
    name: "Mexico City",
    country: "Mexico",
    image: "https://images.unsplash.com/photo-1585464231875-d9ef1f5ad396?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWV4aWNvJTIwY2l0eXxlbnwwfHwwfHx8MA%3D%3D",
    safetyScore: 70,
    tier: "standard",
    price: 14.99,
    tags: ["north america", "city", "cultural"]
  }
];

// Recent searches
const recentSearches = [
  "Paris, France",
  "Tokyo, Japan",
  "Barcelona, Spain",
  "New York, US"
];

const Search = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState("all");
  const [filteredDestinations, setFilteredDestinations] = useState<Destination[]>(destinations);
  
  // Filter destinations based on searchQuery and activeView
  useEffect(() => {
    let results = destinations;
    
    // Filter by search text
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        dest => 
          dest.name.toLowerCase().includes(query) || 
          dest.country.toLowerCase().includes(query) ||
          dest.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    // Filter by view type
    if (activeView === "purchased") {
      results = results.filter(dest => dest.purchased);
    } else if (activeView === "available") {
      results = results.filter(dest => !dest.purchased);
    }
    
    setFilteredDestinations(results);
  }, [searchQuery, activeView]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would trigger a search API call
    toast({
      title: "Search performed",
      description: `Searching for "${searchQuery}"...`
    });
  };

  const handleFreePreview = (destination: Destination) => {
    navigate(`/destination/${destination.id}`);
  };
  
  const handlePurchaseAccess = (destination: Destination) => {
    toast({
      title: "Purchase Flow",
      description: `Starting purchase flow for ${destination.name} ($${destination.price})`
    });
  };

  const getTierBadge = (tier: DestinationTier) => {
    switch (tier) {
      case "premium":
        return <Badge className="bg-[#9b87f5]">Premium</Badge>;
      case "standard":
        return <Badge variant="outline" className="border-blue-400 text-blue-500">Standard</Badge>;
      case "emerging":
        return <Badge variant="outline" className="border-green-400 text-green-500">Emerging</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-teal-50 pb-20">
      {/* Header with search bar */}
      <div className="sticky top-0 z-10 bg-white shadow-sm">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="flex items-center py-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => navigate(-1)}
              className="mr-2"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input 
                  className="pl-10 pr-4 py-2 w-full" 
                  placeholder="Search destinations..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="ml-2">
                  <Filter className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Filter Options</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => setActiveView("all")}>
                    All Destinations
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setActiveView("purchased")}>
                    My Purchased Destinations
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setActiveView("available")}>
                    Available Destinations
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem>By Safety Rating</DropdownMenuItem>
                  <DropdownMenuItem>By Region</DropdownMenuItem>
                  <DropdownMenuItem>By Price</DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container max-w-4xl mx-auto px-4 py-6">
        {/* View tabs */}
        <Tabs defaultValue="all" value={activeView} onValueChange={setActiveView} className="mb-6">
          <TabsList className="grid grid-cols-3">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="purchased">Purchased</TabsTrigger>
            <TabsTrigger value="available">Available</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* If there's a search query */}
        {searchQuery && (
          <div className="mb-6">
            <h2 className="text-lg font-medium mb-3">Search Results for "{searchQuery}"</h2>
            {filteredDestinations.length === 0 ? (
              <Card>
                <CardContent className="pt-6 flex flex-col items-center justify-center py-10">
                  <SearchIcon className="h-12 w-12 text-gray-300 mb-2" />
                  <p className="text-gray-500">No destinations found.</p>
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={() => setSearchQuery("")}
                  >
                    Clear Search
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDestinations.map((destination) => (
                  <Card key={destination.id} className="overflow-hidden">
                    <div className="relative h-40">
                      <img 
                        src={destination.image} 
                        alt={destination.name} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 to-transparent p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            {getTierBadge(destination.tier)}
                          </div>
                          <div className="flex items-center">
                            <Badge className={`${destination.safetyScore >= 80 ? 'bg-green-500' : destination.safetyScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}>
                              {destination.safetyScore}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      {destination.tier === "premium" && !destination.purchased && (
                        <div className="absolute bottom-0 right-0 p-2">
                          <Lock className="h-5 w-5 text-white drop-shadow-lg" />
                        </div>
                      )}
                    </div>
                    <CardContent className="pt-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium">{destination.name}</h3>
                          <p className="text-sm text-gray-500">{destination.country}</p>
                        </div>
                        <div className="text-right">
                          {destination.purchased ? (
                            <div className="flex items-center text-sm text-green-600">
                              <Clock className="h-4 w-4 mr-1" />
                              <span>{destination.daysRemaining} days left</span>
                            </div>
                          ) : (
                            <p className="font-medium text-[#9b87f5]">${destination.price.toFixed(2)}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="mt-3 flex items-center justify-between">
                        {destination.purchased ? (
                          <Button 
                            className="w-full bg-[#9b87f5] hover:bg-[#8a2be2]"
                            onClick={() => navigate(`/destination/${destination.id}`)}
                          >
                            View Details
                          </Button>
                        ) : (
                          <div className="grid grid-cols-2 gap-2 w-full">
                            <Button 
                              variant="outline"
                              onClick={() => handleFreePreview(destination)}
                              className="text-[#9b87f5] border-[#9b87f5]"
                            >
                              Free Preview
                            </Button>
                            <Button 
                              onClick={() => handlePurchaseAccess(destination)}
                            >
                              Purchase Access
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* If there's no search query, show recent searches and popular destinations */}
        {!searchQuery && (
          <>
            {/* Recent searches */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-lg font-medium">Recent Searches</h2>
                <Button variant="ghost" size="sm" className="text-[#9b87f5]">
                  Clear All
                </Button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {recentSearches.map((search, idx) => (
                  <Button 
                    key={idx} 
                    variant="outline" 
                    className="justify-start"
                    onClick={() => setSearchQuery(search)}
                  >
                    <SearchIcon className="h-4 w-4 mr-2" />
                    {search}
                  </Button>
                ))}
              </div>
            </div>

            {/* Popular destinations */}
            <div>
              <h2 className="text-lg font-medium mb-3">Popular Destinations</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredDestinations.slice(0, 6).map((destination) => (
                  <Card key={destination.id} className="overflow-hidden">
                    <div className="relative h-40">
                      <img 
                        src={destination.image} 
                        alt={destination.name} 
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 to-transparent p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            {getTierBadge(destination.tier)}
                          </div>
                          <div className="flex items-center">
                            <Badge className={`${destination.safetyScore >= 80 ? 'bg-green-500' : destination.safetyScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}>
                              {destination.safetyScore}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      {destination.tier === "premium" && !destination.purchased && (
                        <div className="absolute bottom-0 right-0 p-2">
                          <Lock className="h-5 w-5 text-white drop-shadow-lg" />
                        </div>
                      )}
                    </div>
                    <CardContent className="pt-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium">{destination.name}</h3>
                          <p className="text-sm text-gray-500">{destination.country}</p>
                        </div>
                        <div className="text-right">
                          {destination.purchased ? (
                            <div className="flex items-center text-sm text-green-600">
                              <Clock className="h-4 w-4 mr-1" />
                              <span>{destination.daysRemaining} days left</span>
                            </div>
                          ) : (
                            <p className="font-medium text-[#9b87f5]">${destination.price.toFixed(2)}</p>
                          )}
                        </div>
                      </div>
                      
                      <div className="mt-3 flex items-center justify-between">
                        {destination.purchased ? (
                          <Button 
                            className="w-full bg-[#9b87f5] hover:bg-[#8a2be2]"
                            onClick={() => navigate(`/destination/${destination.id}`)}
                          >
                            View Details
                          </Button>
                        ) : (
                          <div className="grid grid-cols-2 gap-2 w-full">
                            <Button 
                              variant="outline"
                              onClick={() => handleFreePreview(destination)}
                              className="text-[#9b87f5] border-[#9b87f5]"
                            >
                              Free Preview
                            </Button>
                            <Button 
                              onClick={() => handlePurchaseAccess(destination)}
                            >
                              Purchase Access
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
      
      {/* Bottom Navigation */}
      <DashboardNavigation />
    </div>
  );
};

export default Search;
