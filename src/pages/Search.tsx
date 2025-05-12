
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Search as SearchIcon, Mic, X, MapPin, List, Map as MapIcon, Filter, 
  Clock, ChevronDown, ChevronRight, Shield 
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Popover, 
  PopoverContent, 
  PopoverTrigger 
} from "@/components/ui/popover";
import { 
  Collapsible, 
  CollapsibleContent, 
  CollapsibleTrigger 
} from "@/components/ui/collapsible";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import DashboardNavigation from "@/components/dashboard/DashboardNavigation";

// Mock data for destinations
const allDestinations = [
  { 
    id: "1", 
    name: "Barcelona", 
    country: "Spain", 
    region: "Europe",
    image: "https://source.unsplash.com/random/300x200/?barcelona", 
    safetyScore: 92,
    description: "Known for its art and architecture. The Sagrada Família and other modernist landmarks designed by Antoni Gaudí dot the city.",
    tags: ["Urban", "Beach", "Nightlife"],
    type: "Urban",
    femaleRating: 87,
    nightSafety: 83,
    publicTransport: 95
  },
  { 
    id: "2", 
    name: "Tokyo", 
    country: "Japan", 
    region: "Asia",
    image: "https://source.unsplash.com/random/300x200/?tokyo", 
    safetyScore: 96,
    description: "A bustling capital that mixes the ultramodern and the traditional, from neon-lit skyscrapers to historic temples.",
    tags: ["Urban", "Cultural", "Food"],
    type: "Urban",
    femaleRating: 94,
    nightSafety: 92,
    publicTransport: 98
  },
  { 
    id: "3", 
    name: "Kyoto", 
    country: "Japan", 
    region: "Asia",
    image: "https://source.unsplash.com/random/300x200/?kyoto", 
    safetyScore: 94,
    description: "Famous for its numerous classical Buddhist temples, gardens, imperial palaces, Shinto shrines and traditional wooden houses.",
    tags: ["Cultural", "Historical", "Temples"],
    type: "Urban",
    femaleRating: 95,
    nightSafety: 90,
    publicTransport: 92
  },
  { 
    id: "4", 
    name: "Paris", 
    country: "France", 
    region: "Europe",
    image: "https://source.unsplash.com/random/300x200/?paris", 
    safetyScore: 87,
    description: "Known worldwide for the Louvre Museum, Notre-Dame cathedral, and the Eiffel tower. The city has a reputation of being romantic.",
    tags: ["Urban", "Cultural", "Food"],
    type: "Urban",
    femaleRating: 82,
    nightSafety: 78,
    publicTransport: 93
  },
  { 
    id: "5", 
    name: "Bali", 
    country: "Indonesia", 
    region: "Asia",
    image: "https://source.unsplash.com/random/300x200/?bali", 
    safetyScore: 89,
    description: "Famous for its volcanic mountains, history, art, and beaches. A popular destination for both adventure travelers and those in need of a little relaxation.",
    tags: ["Beach", "Nature", "Spiritual"],
    type: "Rural",
    femaleRating: 86,
    nightSafety: 80,
    publicTransport: 75
  },
  { 
    id: "6", 
    name: "Queenstown", 
    country: "New Zealand", 
    region: "Oceania",
    image: "https://source.unsplash.com/random/300x200/?queenstown", 
    safetyScore: 98,
    description: "A resort town built around an inlet called Queenstown Bay on Lake Wakatipu. Known for adventure sports and breathtaking scenery.",
    tags: ["Nature", "Adventure", "Scenic"],
    type: "Rural",
    femaleRating: 96,
    nightSafety: 94,
    publicTransport: 86
  },
  { 
    id: "7", 
    name: "Reykjavik", 
    country: "Iceland", 
    region: "Europe",
    image: "https://source.unsplash.com/random/300x200/?reykjavik", 
    safetyScore: 97,
    description: "Reykjavík is the capital and largest city of Iceland. It is the center of Iceland's cultural, economic, and governmental activity.",
    tags: ["Nature", "Adventure", "Cultural"],
    type: "Urban",
    femaleRating: 95,
    nightSafety: 93,
    publicTransport: 90
  },
  { 
    id: "8", 
    name: "Singapore", 
    country: "Singapore", 
    region: "Asia",
    image: "https://source.unsplash.com/random/300x200/?singapore", 
    safetyScore: 98,
    description: "A global financial center with a tropical climate and multicultural population. Known for its clean streets and modern architecture.",
    tags: ["Urban", "Food", "Cultural"],
    type: "Urban",
    femaleRating: 97,
    nightSafety: 95,
    publicTransport: 99
  }
];

// Categories for browsing
const categories = [
  { id: "beach", name: "Beach", icon: "🏖️" },
  { id: "city", name: "City", icon: "🏙️" },
  { id: "mountain", name: "Mountain", icon: "⛰️" },
  { id: "cultural", name: "Cultural", icon: "🏛️" },
  { id: "nature", name: "Nature", icon: "🌳" },
  { id: "food", name: "Food", icon: "🍴" },
  { id: "adventure", name: "Adventure", icon: "🧗‍♀️" },
  { id: "relaxation", name: "Relaxation", icon: "🧘‍♀️" }
];

// Regions for filtering
const regions = [
  { id: "all", name: "All Regions" },
  { id: "europe", name: "Europe" },
  { id: "asia", name: "Asia" },
  { id: "northAmerica", name: "North America" },
  { id: "southAmerica", name: "South America" },
  { id: "africa", name: "Africa" },
  { id: "oceania", name: "Oceania" }
];

// Destination types for filtering
const destinationTypes = [
  { id: "all", name: "All Types" },
  { id: "urban", name: "Urban" },
  { id: "rural", name: "Rural" },
  { id: "coastal", name: "Coastal" },
  { id: "mountain", name: "Mountain" }
];

const Search = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchHistory, setSearchHistory] = useState<string[]>([
    "Tokyo", "Barcelona", "New York"
  ]);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [showFilters, setShowFilters] = useState(false);
  
  // Filter states
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [safetyMinimum, setSafetyMinimum] = useState(70);
  const [femaleFriendly, setFemaleFriendly] = useState(false);
  const [nightSafety, setNightSafety] = useState(false);
  const [publicTransport, setPublicTransport] = useState(false);
  
  const [filteredDestinations, setFilteredDestinations] = useState(allDestinations);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  // Update filtered destinations when search or filters change
  useEffect(() => {
    let results = allDestinations;
    
    // Apply text search
    if (searchQuery) {
      results = results.filter(
        destination => 
          destination.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
          destination.country.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply region filter
    if (selectedRegion !== "all") {
      results = results.filter(
        destination => destination.region.toLowerCase() === selectedRegion.toLowerCase()
      );
    }
    
    // Apply type filter
    if (selectedType !== "all") {
      results = results.filter(
        destination => destination.type.toLowerCase() === selectedType.toLowerCase()
      );
    }
    
    // Apply safety minimum filter
    results = results.filter(destination => destination.safetyScore >= safetyMinimum);
    
    // Apply female-friendly filter
    if (femaleFriendly) {
      results = results.filter(destination => destination.femaleRating >= 85);
    }
    
    // Apply night safety filter
    if (nightSafety) {
      results = results.filter(destination => destination.nightSafety >= 85);
    }
    
    // Apply public transport filter
    if (publicTransport) {
      results = results.filter(destination => destination.publicTransport >= 85);
    }
    
    setFilteredDestinations(results);
  }, [searchQuery, selectedRegion, selectedType, safetyMinimum, femaleFriendly, nightSafety, publicTransport]);
  
  // Handle search submission
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (searchQuery.trim() && !searchHistory.includes(searchQuery)) {
      setSearchHistory(prev => [searchQuery, ...prev].slice(0, 5));
    }
    
    setShowSuggestions(false);
    
    toast({
      title: `Search results for "${searchQuery}"`,
      description: `Found ${filteredDestinations.length} destinations`,
    });
  };
  
  // Handle voice search
  const handleVoiceSearch = () => {
    toast({
      title: "Voice Search",
      description: "Voice search functionality would be activated here",
    });
  };
  
  // Handle selection from search history
  const handleHistorySelect = (query: string) => {
    setSearchQuery(query);
    setShowSuggestions(false);
  };
  
  // Handle clearing search history
  const handleClearHistory = () => {
    setSearchHistory([]);
    toast({
      title: "Search History Cleared",
      description: "Your search history has been cleared",
    });
  };
  
  // Get search suggestions based on current query
  const getSearchSuggestions = () => {
    if (!searchQuery) return [];
    
    return allDestinations
      .filter(dest => 
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.country.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, 5);
  };
  
  // Handle category selection
  const handleCategorySelect = (category: string) => {
    toast({
      title: `${category} Category`,
      description: `Showing destinations in the ${category} category`,
    });
  };
  
  // Handle destination selection
  const handleDestinationSelect = (id: string) => {
    navigate(`/destination/${id}`);
  };
  
  // Reset all filters to default values
  const resetFilters = () => {
    setSelectedRegion("all");
    setSelectedType("all");
    setSafetyMinimum(70);
    setFemaleFriendly(false);
    setNightSafety(false);
    setPublicTransport(false);
    
    toast({
      title: "Filters Reset",
      description: "All search filters have been reset to default values",
    });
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
            <h1 className="text-lg font-semibold">Explore Destinations</h1>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative">
          <Input 
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSuggestions(!!e.target.value);
            }}
            onFocus={() => setShowSuggestions(!!searchQuery)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            placeholder="Search cities, countries, or regions..." 
            className="pl-10 py-6 rounded-xl pr-16 bg-white" 
          />
          <SearchIcon className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <div className="absolute right-2 top-2 flex items-center space-x-2">
            <Button 
              type="button"
              size="icon" 
              variant="ghost"
              onClick={handleVoiceSearch}
              className="h-8 w-8 rounded-full"
            >
              <Mic className="h-4 w-4 text-gray-600" />
            </Button>
            <Button 
              type="submit"
              size="sm" 
              className="rounded-lg"
            >
              Search
            </Button>
          </div>
          
          {/* Search Suggestions */}
          {showSuggestions && searchQuery && (
            <div className="absolute left-0 right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-80 overflow-y-auto">
              {getSearchSuggestions().length > 0 ? (
                <ul className="py-2">
                  {getSearchSuggestions().map((suggestion) => (
                    <li 
                      key={suggestion.id}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center"
                      onClick={() => {
                        setSearchQuery(suggestion.name);
                        setShowSuggestions(false);
                        handleSearch(new Event("submit") as any);
                      }}
                    >
                      <MapPin className="h-4 w-4 mr-2 text-gray-500" />
                      <div>
                        <span className="block">{suggestion.name}</span>
                        <span className="text-sm text-gray-500">{suggestion.country}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-4 py-3 text-gray-500">
                  No matches found for "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </form>
        
        {/* Recent Searches */}
        {searchHistory.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-medium text-gray-600">Recent Searches</h2>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-xs h-7 text-gray-500"
                onClick={handleClearHistory}
              >
                Clear
              </Button>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {searchHistory.map((query, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="whitespace-nowrap flex items-center"
                  onClick={() => handleHistorySelect(query)}
                >
                  <Clock className="h-3 w-3 mr-1 text-gray-500" />
                  {query}
                </Button>
              ))}
            </div>
          </section>
        )}
        
        {/* Browse Categories */}
        <section>
          <h2 className="text-sm font-medium text-gray-600 mb-2">Browse Categories</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex-none flex flex-col items-center cursor-pointer"
                onClick={() => handleCategorySelect(category.name)}
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm text-2xl">
                  {category.icon}
                </div>
                <span className="text-xs mt-1 text-gray-700">{category.name}</span>
              </div>
            ))}
          </div>
        </section>
        
        {/* Popular Destinations */}
        <section>
          <h2 className="text-sm font-medium text-gray-600 mb-2">Popular Destinations</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {allDestinations
              .sort((a, b) => b.safetyScore - a.safetyScore)
              .slice(0, 4)
              .map((destination) => (
                <Card 
                  key={destination.id}
                  className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleDestinationSelect(destination.id)}
                >
                  <div className="h-24 md:h-32 relative">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute top-1 right-1">
                      <div className={`bg-white/90 px-1.5 py-0.5 rounded-full text-xs font-medium flex items-center ${
                        destination.safetyScore >= 90 ? 'text-green-600' : 
                        destination.safetyScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        <Shield className="h-3 w-3 mr-0.5" />
                        {destination.safetyScore}
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-2">
                    <h3 className="font-medium text-sm">{destination.name}</h3>
                    <p className="text-xs text-gray-600">{destination.country}</p>
                  </CardContent>
                </Card>
              ))}
          </div>
        </section>
        
        {/* View Toggle & Filters */}
        <section className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm sticky top-16 z-10">
          <div className="flex space-x-1">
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
          
          <div className="flex items-center">
            <span className="text-sm text-gray-600 mr-2">
              {filteredDestinations.length} results
            </span>
            <Popover>
              <PopoverTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex items-center"
                >
                  <Filter className="h-4 w-4 mr-1" />
                  Filters
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4" side="bottom" align="end">
                <div className="space-y-4">
                  <h3 className="font-medium mb-2">Filter Options</h3>
                  
                  {/* Region Filter */}
                  <div>
                    <Label className="text-sm">Region</Label>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full justify-between text-left font-normal" size="sm">
                          <span>{regions.find(r => r.id === selectedRegion)?.name}</span>
                          <ChevronDown className="h-4 w-4 opacity-50" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        {regions.map((region) => (
                          <DropdownMenuItem 
                            key={region.id}
                            onClick={() => setSelectedRegion(region.id)}
                          >
                            {region.name}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  {/* Type Filter */}
                  <div>
                    <Label className="text-sm">Destination Type</Label>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" className="w-full justify-between text-left font-normal" size="sm">
                          <span>{destinationTypes.find(t => t.id === selectedType)?.name}</span>
                          <ChevronDown className="h-4 w-4 opacity-50" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        {destinationTypes.map((type) => (
                          <DropdownMenuItem 
                            key={type.id}
                            onClick={() => setSelectedType(type.id)}
                          >
                            {type.name}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                  
                  {/* Safety Score Minimum */}
                  <div>
                    <Label className="text-sm">Minimum Safety Score: {safetyMinimum}</Label>
                    <div className="flex items-center mt-1">
                      <span className="text-xs">70</span>
                      <input
                        type="range"
                        min={70}
                        max={100}
                        step={5}
                        value={safetyMinimum}
                        onChange={(e) => setSafetyMinimum(parseInt(e.target.value))}
                        className="mx-2 flex-1"
                      />
                      <span className="text-xs">100</span>
                    </div>
                  </div>
                  
                  {/* Safety Specific Filters */}
                  <div className="space-y-2">
                    <Label className="text-sm">Safety Features</Label>
                    <div className="flex items-center">
                      <Checkbox 
                        id="female-friendly" 
                        checked={femaleFriendly}
                        onCheckedChange={(checked) => 
                          setFemaleFriendly(checked === true)
                        }
                      />
                      <label
                        htmlFor="female-friendly"
                        className="ml-2 text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        Female-friendly areas
                      </label>
                    </div>
                    
                    <div className="flex items-center">
                      <Checkbox 
                        id="night-safety" 
                        checked={nightSafety}
                        onCheckedChange={(checked) => 
                          setNightSafety(checked === true)
                        }
                      />
                      <label
                        htmlFor="night-safety"
                        className="ml-2 text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        Safe for night walks
                      </label>
                    </div>
                    
                    <div className="flex items-center">
                      <Checkbox 
                        id="public-transport" 
                        checked={publicTransport}
                        onCheckedChange={(checked) => 
                          setPublicTransport(checked === true)
                        }
                      />
                      <label
                        htmlFor="public-transport"
                        className="ml-2 text-sm font-normal leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        Safe public transportation
                      </label>
                    </div>
                  </div>
                  
                  <div className="pt-2 flex justify-between">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={resetFilters}
                    >
                      Reset All
                    </Button>
                    <Button 
                      size="sm"
                      onClick={() => {
                        toast({
                          title: "Filters Applied",
                          description: `Found ${filteredDestinations.length} matching destinations`
                        });
                      }}
                    >
                      Apply Filters
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </section>
        
        {/* Results View */}
        <Tabs defaultValue="list" value={viewMode} onValueChange={(value) => setViewMode(value as "list" | "map")}>
          <TabsContent value="list" className="mt-0">
            <div className="space-y-4">
              {filteredDestinations.length > 0 ? (
                filteredDestinations.map((destination) => (
                  <Card 
                    key={destination.id}
                    className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => handleDestinationSelect(destination.id)}
                  >
                    <div className="flex flex-col sm:flex-row">
                      <div className="sm:w-1/3 relative">
                        <img
                          src={destination.image}
                          alt={destination.name}
                          className="w-full h-48 sm:h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 flex flex-col space-y-1">
                          <div className={`bg-white px-2 py-1 rounded-full font-medium text-sm flex items-center ${
                            destination.safetyScore >= 90 ? 'text-green-600' : 
                            destination.safetyScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            <Shield className="h-4 w-4 mr-1" />
                            <span>{destination.safetyScore}</span>
                          </div>
                          {femaleFriendly && destination.femaleRating >= 85 && (
                            <Badge className="bg-purple-100 hover:bg-purple-200 text-purple-800 border-purple-200">
                              Female-friendly
                            </Badge>
                          )}
                          {nightSafety && destination.nightSafety >= 85 && (
                            <Badge className="bg-indigo-100 hover:bg-indigo-200 text-indigo-800 border-indigo-200">
                              Safe at night
                            </Badge>
                          )}
                        </div>
                      </div>
                      <CardContent className="sm:w-2/3 p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium text-lg">{destination.name}</h3>
                            <p className="text-sm text-gray-600">{destination.country}</p>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{destination.description}</p>
                        
                        <Collapsible className="mt-2">
                          <div className="flex flex-wrap gap-1 mt-1">
                            {destination.tags.map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          
                          <CollapsibleTrigger asChild>
                            <Button variant="ghost" size="sm" className="p-0 h-auto text-xs text-primary mt-1">
                              Safety Details <ChevronDown className="h-3 w-3 ml-1" />
                            </Button>
                          </CollapsibleTrigger>
                          
                          <CollapsibleContent>
                            <div className="mt-2 space-y-1 text-sm">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Female Traveler Rating:</span>
                                <span className={`font-medium ${
                                  destination.femaleRating >= 90 ? 'text-green-600' : 
                                  destination.femaleRating >= 80 ? 'text-yellow-600' : 'text-red-600'
                                }`}>
                                  {destination.femaleRating}/100
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Night Safety:</span>
                                <span className={`font-medium ${
                                  destination.nightSafety >= 90 ? 'text-green-600' : 
                                  destination.nightSafety >= 80 ? 'text-yellow-600' : 'text-red-600'
                                }`}>
                                  {destination.nightSafety}/100
                                </span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Public Transport Safety:</span>
                                <span className={`font-medium ${
                                  destination.publicTransport >= 90 ? 'text-green-600' : 
                                  destination.publicTransport >= 80 ? 'text-yellow-600' : 'text-red-600'
                                }`}>
                                  {destination.publicTransport}/100
                                </span>
                              </div>
                            </div>
                          </CollapsibleContent>
                        </Collapsible>
                        
                        <div className="mt-3 flex justify-between">
                          <div className="text-xs text-gray-500">
                            <span className="flex items-center">
                              <Clock className="h-3 w-3 mr-1" />
                              Updated 2 days ago
                            </span>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-xs h-7"
                            onClick={(e) => {
                              e.stopPropagation();
                              navigate(`/destination/${destination.id}`);
                            }}
                          >
                            View Details <ChevronRight className="ml-1 h-3 w-3" />
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-lg shadow-sm">
                  <MapPin className="mx-auto h-12 w-12 text-gray-300" />
                  <h3 className="mt-2 text-xl font-medium text-gray-900">No destinations found</h3>
                  <p className="mt-1 text-gray-500">Try adjusting your filters or search term</p>
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={resetFilters}
                  >
                    Reset Filters
                  </Button>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="map" className="mt-0">
            <div className="bg-gray-200 rounded-lg h-[60vh] flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Map view would display destinations here</p>
                <p className="text-sm text-gray-500">Showing {filteredDestinations.length} destinations</p>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    toast({
                      title: "Map View",
                      description: "This would display an interactive map with all matching destinations"
                    });
                  }}
                >
                  Load Interactive Map
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
      
      {/* Navigation Bar */}
      <div className="pb-24">
        <DashboardNavigation />
      </div>
    </div>
  );
};

export default Search;
