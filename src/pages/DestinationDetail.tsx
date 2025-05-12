import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, Shield, MapPin, Heart, Share2, Clock, Calendar, 
  Globe, Phone, AlertTriangle, CheckCircle, User, Star, ChevronRight,
  Map as MapIcon, Download, Bell, Volume2, Clock3, SlidersHorizontal,
  CircleAlert, CircleCheck, BatteryCharging, Languages
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { toast } from "@/hooks/use-toast";
import DashboardNavigation from "@/components/dashboard/DashboardNavigation";

// Mock data for the destination details
const destinations = [
  { 
    id: "1", 
    name: "Barcelona", 
    country: "Spain", 
    image: "https://source.unsplash.com/random/800x400/?barcelona", 
    gallery: [
      "https://source.unsplash.com/random/600x400/?barcelona,sagradafamilia",
      "https://source.unsplash.com/random/600x400/?barcelona,beach",
      "https://source.unsplash.com/random/600x400/?barcelona,gothic"
    ],
    safetyScore: 92,
    femaleRating: 87,
    nightSafety: 83,
    publicTransport: 95,
    description: "Barcelona, the cosmopolitan capital of Spain's Catalonia region, is known for its art and architecture. The fantastical Sagrada Família church and other modernist landmarks designed by Antoni Gaudí dot the city. Museu Picasso and Fundació Joan Miró feature modern art by their namesakes. City history museum MUHBA, includes several Roman archaeological sites.",
    tags: ["Urban", "Beach", "Nightlife", "Cultural"],
    safetyTips: [
      "Beware of pickpockets in crowded tourist areas like La Rambla",
      "Use official taxis or trusted rideshare services, especially at night",
      "Keep valuables secure and be aware of your surroundings in busy areas",
      "Public transportation is generally safe but be vigilant during late hours"
    ],
    emergencyInfo: {
      police: "112",
      medicalEmergency: "112",
      touristPolice: "+34 932 903 000",
      embassy: "Varies by country - check your nation's resources"
    },
    safeAreas: [
      "Eixample District",
      "Gràcia",
      "Poblenou",
      "Most beach areas during daylight hours"
    ],
    areasToAvoid: [
      "Parts of El Raval at night",
      "La Rambla late at night",
      "Isolated areas of Montjuïc after dark"
    ],
    reviews: [
      {
        id: "r1",
        user: "Sarah M.",
        rating: 4.5,
        date: "March 2023",
        content: "I felt very safe as a solo female traveler in Barcelona. The metro system was clean and efficient. Just be cautious about pickpockets in tourist areas!"
      },
      {
        id: "r2",
        user: "Emily K.",
        rating: 4.0,
        date: "January 2023",
        content: "Had a wonderful experience in Barcelona. Stayed in Eixample and felt safe walking around even in evenings. The city has a great atmosphere and the local people were helpful."
      },
      {
        id: "r3",
        user: "Jessica T.",
        rating: 5.0, 
        date: "May 2023",
        content: "Barcelona exceeded my expectations for safety! I was nervous about traveling alone but found it to be very welcoming. The beach areas are well-monitored and public transportation is excellent."
      }
    ],
    accommodations: [
      {
        id: "a1",
        name: "Hotel Catalonia Plaza",
        type: "Hotel",
        safetyScore: 95,
        image: "https://source.unsplash.com/random/300x200/?hotel"
      },
      {
        id: "a2",
        name: "Barcelona Female Hostel",
        type: "Hostel",
        safetyScore: 93,
        image: "https://source.unsplash.com/random/300x200/?hostel"
      },
      {
        id: "a3",
        name: "Eixample Apartment",
        type: "Apartment",
        safetyScore: 91,
        image: "https://source.unsplash.com/random/300x200/?apartment"
      }
    ],
    // New data for enhanced features
    safetyVerification: {
      sources: ["Official Crime Statistics", "Local Police Reports", "500+ Female Traveler Reviews"],
      lastVerified: "2 days ago",
      verificationLevel: "High",
      communityReports: 317
    },
    safetyPhrasesInLocalLanguage: [
      { phrase: "Help me please", translation: "Ayúdame por favor", pronunciation: "ah-YOO-dah-meh por fah-VOR" },
      { phrase: "I need a police officer", translation: "Necesito un policía", pronunciation: "neh-seh-SEE-toh oon poh-lee-SEE-ah" },
      { phrase: "Is this area safe?", translation: "¿Esta zona es segura?", pronunciation: "EH-stah SOH-nah ess seh-GOO-rah?" }
    ],
    timeBasedSafetyScores: {
      morning: 95,
      afternoon: 93,
      evening: 85,
      night: 75
    },
    localSafetyContacts: [
      { name: "Women's Help Center", phone: "+34 900 900 120", distance: "1.2 km" },
      { name: "Tourist Police Station", phone: "+34 932 903 000", distance: "0.8 km" },
      { name: "International Women's House", phone: "+34 933 175 910", distance: "2.5 km" }
    ],
    safetyAlerts: [
      { 
        id: "alert1", 
        type: "Transportation", 
        severity: "medium",
        title: "Metro Line 3 Disruption",
        description: "Partial closure on Line 3 affecting access to Sagrada Familia. Use Line 5 as an alternative.",
        timePosted: "3 hours ago"
      },
      { 
        id: "alert2", 
        type: "Event", 
        severity: "low",
        title: "Public Demonstration",
        description: "Scheduled peaceful demonstration in Plaza Catalunya from 5-7 PM today. Expect crowds and minor delays.",
        timePosted: "6 hours ago"
      }
    ],
    safetyHeatMapUrl: "https://source.unsplash.com/random/600x400/?heatmap"
  },
  { 
    id: "2", 
    name: "Tokyo", 
    country: "Japan",
    image: "https://source.unsplash.com/random/800x400/?tokyo", 
    gallery: [
      "https://source.unsplash.com/random/600x400/?tokyo,shinjuku",
      "https://source.unsplash.com/random/600x400/?tokyo,shibuya",
      "https://source.unsplash.com/random/600x400/?tokyo,temple"
    ],
    safetyScore: 96,
    femaleRating: 94,
    nightSafety: 92,
    publicTransport: 98,
    description: "Tokyo, Japan's busy capital, mixes the ultramodern and the traditional, from neon-lit skyscrapers to historic temples. The opulent Meiji Shinto Shrine is known for its towering gate and surrounding woods. The Imperial Palace sits amid large public gardens. The city's many museums offer exhibits ranging from classical art (in the Tokyo National Museum) to a reconstructed kabuki theater (in the Edo-Tokyo Museum).",
    tags: ["Urban", "Cultural", "Food", "Shopping"],
    safetyTips: [
      "Tokyo is generally very safe, but remain vigilant with personal belongings",
      "Public transportation is extremely reliable and safe at all hours",
      "English signage is common in major areas and stations",
      "Be aware of crowded trains during rush hour"
    ],
    emergencyInfo: {
      police: "110",
      medicalEmergency: "119",
      touristPolice: "03-3501-0110",
      embassy: "Varies by country - check your nation's resources"
    },
    safeAreas: [
      "Shibuya",
      "Shinjuku",
      "Ginza",
      "Roppongi (main areas)"
    ],
    areasToAvoid: [
      "Parts of Kabukicho at night",
      "Some areas of Roppongi late at night"
    ],
    reviews: [
      {
        id: "r1",
        user: "Laura B.",
        rating: 5.0,
        date: "April 2023",
        content: "Tokyo is the safest city I've ever visited as a solo female traveler. I felt comfortable walking alone at any hour. The train system is amazing and I never felt unsafe!"
      },
      {
        id: "r2",
        user: "Amanda W.",
        rating: 5.0,
        date: "February 2023",
        content: "Incredible safety standards everywhere in Tokyo. People are respectful and helpful even with the language barrier. Highly recommend for solo female travelers."
      },
      {
        id: "r3",
        user: "Michelle D.",
        rating: 4.8, 
        date: "June 2023",
        content: "I was amazed by how safe Tokyo felt at all hours. The public transportation is impeccably clean and efficient. Found it easy to navigate despite not speaking Japanese."
      }
    ],
    accommodations: [
      {
        id: "a1",
        name: "Hotel Gracery Shinjuku",
        type: "Hotel",
        safetyScore: 97,
        image: "https://source.unsplash.com/random/300x200/?hotel,tokyo"
      },
      {
        id: "a2",
        name: "Sakura Female Hostel",
        type: "Hostel",
        safetyScore: 96,
        image: "https://source.unsplash.com/random/300x200/?hostel,japan"
      },
      {
        id: "a3",
        name: "Shibuya Loft Apartment",
        type: "Apartment",
        safetyScore: 95,
        image: "https://source.unsplash.com/random/300x200/?apartment,tokyo"
      }
    ]
  }
];

const DestinationDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [timeOfDay, setTimeOfDay] = useState<"morning" | "afternoon" | "evening" | "night">("afternoon");
  const [showSafetyHeatMap, setShowSafetyHeatMap] = useState(false);
  const [downloadingOfflineData, setDownloadingOfflineData] = useState(false);
  
  // Find the destination by ID from our mock data
  const destination = destinations.find(d => d.id === id);
  
  // If no destination is found, redirect to search
  if (!destination) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-purple-50 to-teal-50">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Destination Not Found</h2>
          <p className="text-gray-600 mb-4">Sorry, we couldn't find information for this destination.</p>
          <Button onClick={() => navigate("/search")}>
            Return to Search
          </Button>
        </div>
      </div>
    );
  }

  // Handle saving destination to favorites
  const handleSave = () => {
    toast({
      title: "Destination Saved",
      description: `${destination.name} has been added to your saved destinations`
    });
  };
  
  // Handle sharing destination
  const handleShare = () => {
    toast({
      title: "Share Destination",
      description: "Sharing options would be displayed here"
    });
  };

  // New handler for viewing detailed safety analysis
  const handleViewSafetyAnalysis = () => {
    navigate('/safety-analysis');
  };

  // New handler for downloading offline data
  const handleDownloadOfflineData = () => {
    setDownloadingOfflineData(true);
    
    // Simulate download process
    setTimeout(() => {
      setDownloadingOfflineData(false);
      toast({
        title: "Offline Data Downloaded",
        description: `${destination.name} safety information is now available offline`
      });
    }, 2000);
  };

  // Get the current safety score based on time of day
  const getCurrentSafetyScore = () => {
    if (!destination.timeBasedSafetyScores) return destination.safetyScore;
    return destination.timeBasedSafetyScores[timeOfDay];
  };

  // Handler for the SOS button
  const handleSOSAction = () => {
    toast({
      title: "Emergency Assistance",
      description: "Connecting you to emergency services and sending your location to trusted contacts",
      variant: "destructive"
    });
  };

  // Handle time slider change
  const handleTimeChange = (value: number[]) => {
    const hour = value[0];
    if (hour >= 5 && hour < 12) setTimeOfDay("morning");
    else if (hour >= 12 && hour < 17) setTimeOfDay("afternoon");
    else if (hour >= 17 && hour < 21) setTimeOfDay("evening");
    else setTimeOfDay("night");
  };

  // Render safety verification sources
  const renderVerificationSources = () => {
    if (!destination.safetyVerification) return null;
    
    return (
      <div className="flex items-center mt-2 text-xs text-gray-500">
        <Clock3 className="h-3 w-3 mr-1" />
        <span>Updated {destination.safetyVerification.lastVerified}</span>
        <span className="mx-1">•</span>
        <span>{destination.safetyVerification.communityReports} traveler reports</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50 pb-20">
      {/* Header with Image */}
      <div className="relative h-64 md:h-80">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute top-4 left-4 z-10">
          <Button 
            variant="ghost" 
            size="icon"
            className="bg-white/20 backdrop-blur-md text-white hover:bg-white/40"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </div>
        <div className="absolute bottom-4 left-4 right-4 z-10">
          <h1 className="text-2xl font-bold text-white">{destination.name}</h1>
          <div className="flex items-center mt-1 text-white/90">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{destination.country}</span>
          </div>
        </div>
      </div>
      
      {/* Quick Action Buttons */}
      <div className="bg-white py-3 px-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center">
          <div className={`px-2 py-1 rounded-full font-medium text-sm flex items-center ${
            getCurrentSafetyScore() >= 90 ? 'bg-green-100 text-green-700' : 
            getCurrentSafetyScore() >= 80 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
          }`}>
            <Shield className="h-4 w-4 mr-1" />
            <span>Safety: {getCurrentSafetyScore()}</span>
          </div>
          <div className="ml-2 text-sm text-gray-600">
            <Clock className="h-4 w-4 inline mr-1" />
            <span>Updated {destination.safetyVerification?.lastVerified || "recently"}</span>
          </div>
        </div>
        <div className="flex space-x-2">
          <Button 
            variant="ghost" 
            size="sm"
            className="text-gray-600"
            onClick={handleSave}
          >
            <Heart className="h-4 w-4 mr-1" />
            <span className="hidden sm:inline">Save</span>
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            className="text-gray-600"
            onClick={handleShare}
          >
            <Share2 className="h-4 w-4 mr-1" />
            <span className="hidden sm:inline">Share</span>
          </Button>
        </div>
      </div>

      {/* Safety Alerts Section - NEW */}
      {destination.safetyAlerts && destination.safetyAlerts.length > 0 && (
        <div className="mx-4 mt-4">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
            <h3 className="font-medium text-amber-800 flex items-center mb-2">
              <CircleAlert className="h-4 w-4 mr-2 text-amber-500" />
              Current Safety Alerts
            </h3>
            <div className="space-y-2">
              {destination.safetyAlerts.map(alert => (
                <div key={alert.id} className="flex items-start">
                  <div className={`h-2 w-2 rounded-full mt-1.5 mr-2 ${
                    alert.severity === 'high' ? 'bg-red-500' : 
                    alert.severity === 'medium' ? 'bg-amber-500' : 'bg-yellow-500'
                  }`} />
                  <div>
                    <p className="text-sm font-medium">{alert.title}</p>
                    <p className="text-xs text-gray-600">{alert.description}</p>
                    <p className="text-xs text-gray-500 mt-1">Posted {alert.timePosted}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* Time-based Safety Slider - NEW */}
      {destination.timeBasedSafetyScores && (
        <div className="mx-4 mt-4">
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              Safety by Time of Day
            </h3>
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
                    getCurrentSafetyScore() >= 90 ? 'bg-green-100 text-green-700' : 
                    getCurrentSafetyScore() >= 80 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    <span className="font-semibold">{getCurrentSafetyScore()}</span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium">{timeOfDay.charAt(0).toUpperCase() + timeOfDay.slice(1)} Safety</p>
                    <p className="text-xs text-gray-500">
                      {timeOfDay === "morning" && "5am - 12pm"}
                      {timeOfDay === "afternoon" && "12pm - 5pm"}
                      {timeOfDay === "evening" && "5pm - 9pm"}
                      {timeOfDay === "night" && "9pm - 5am"}
                    </p>
                  </div>
                </div>
                <div>
                  {timeOfDay === "night" && (
                    <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                      Extra Caution
                    </Badge>
                  )}
                  {timeOfDay === "morning" && (
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Safest Time
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Emergency Action Buttons - Updated */}
      <div className="mx-4 mt-4 grid grid-cols-4 gap-2">
        <Button 
          variant="outline" 
          className="flex flex-col items-center p-3 h-auto"
          onClick={handleDownloadOfflineData}
        >
          <Download className={`h-5 w-5 mb-1 ${downloadingOfflineData ? 'text-primary animate-pulse' : ''}`} />
          <span className="text-xs">Offline Data</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="flex flex-col items-center p-3 h-auto"
          onClick={() => {
            toast({
              title: "Voice Guide",
              description: "Safety information is now available via voice guide"
            });
          }}
        >
          <Volume2 className="h-5 w-5 mb-1" />
          <span className="text-xs">Voice Guide</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="flex flex-col items-center p-3 h-auto"
          onClick={handleViewSafetyAnalysis}
        >
          <Shield className="h-5 w-5 mb-1" />
          <span className="text-xs">Safety Analysis</span>
        </Button>
        
        <Button 
          variant="destructive" 
          className="flex flex-col items-center p-3 h-auto"
          onClick={handleSOSAction}
        >
          <AlertTriangle className="h-5 w-5 mb-1" />
          <span className="text-xs">SOS</span>
        </Button>
      </div>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Overview Section */}
        <section>
          <h2 className="text-xl font-semibold mb-3">Overview</h2>
          <p className="text-gray-700">{destination.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {destination.tags.map(tag => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        </section>
        
        {/* Safety Scores */}
        <section>
          <h2 className="text-xl font-semibold mb-3 flex items-center justify-between">
            <span>Safety Assessment</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm"
                    className="text-xs"
                    onClick={() => setShowSafetyHeatMap(!showSafetyHeatMap)}
                  >
                    {showSafetyHeatMap ? "Hide Heat Map" : "Show Heat Map"}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>View safety heat map of the area</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </h2>

          {/* Safety Heat Map - NEW */}
          {showSafetyHeatMap && destination.safetyHeatMapUrl && (
            <div className="mb-4">
              <div className="relative rounded-lg overflow-hidden h-60">
                <img 
                  src={destination.safetyHeatMapUrl} 
                  alt="Safety Heat Map" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 right-2 bg-white rounded px-2 py-1 text-xs shadow-sm">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-1"></div>
                    <span className="mr-2">Safer</span>
                    <div className="w-2 h-2 rounded-full bg-yellow-500 mr-1"></div>
                    <span className="mr-2">Use Caution</span>
                    <div className="w-2 h-2 rounded-full bg-red-500 mr-1"></div>
                    <span>Avoid</span>
                  </div>
                </div>
              </div>
              {renderVerificationSources()}
            </div>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-600">Overall Safety</h3>
                  <div className={`px-2 py-1 rounded-full text-sm font-medium ${
                    destination.safetyScore >= 90 ? 'bg-green-100 text-green-700' : 
                    destination.safetyScore >= 80 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {destination.safetyScore}/100
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className={`h-2 rounded-full ${
                      destination.safetyScore >= 90 ? 'bg-green-500' : 
                      destination.safetyScore >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${destination.safetyScore}%` }}
                  ></div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-600">Women's Rating</h3>
                  <div className={`px-2 py-1 rounded-full text-sm font-medium ${
                    destination.femaleRating >= 90 ? 'bg-green-100 text-green-700' : 
                    destination.femaleRating >= 80 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {destination.femaleRating}/100
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className={`h-2 rounded-full ${
                      destination.femaleRating >= 90 ? 'bg-green-500' : 
                      destination.femaleRating >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${destination.femaleRating}%` }}
                  ></div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-600">Night Safety</h3>
                  <div className={`px-2 py-1 rounded-full text-sm font-medium ${
                    destination.nightSafety >= 90 ? 'bg-green-100 text-green-700' : 
                    destination.nightSafety >= 80 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {destination.nightSafety}/100
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className={`h-2 rounded-full ${
                      destination.nightSafety >= 90 ? 'bg-green-500' : 
                      destination.nightSafety >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${destination.nightSafety}%` }}
                  ></div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium text-gray-600">Public Transport</h3>
                  <div className={`px-2 py-1 rounded-full text-sm font-medium ${
                    destination.publicTransport >= 90 ? 'bg-green-100 text-green-700' : 
                    destination.publicTransport >= 80 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {destination.publicTransport}/100
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div 
                    className={`h-2 rounded-full ${
                      destination.publicTransport >= 90 ? 'bg-green-500' : 
                      destination.publicTransport >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${destination.publicTransport}%` }}
                  ></div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
        
        {/* Safety Verification - NEW */}
        {destination.safetyVerification && (
          <section className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-medium text-lg flex items-center">
              <CircleCheck className="h-5 w-5 mr-2 text-green-500" />
              Safety Verification
            </h3>
            <div className="mt-2">
              <div className="flex items-center mb-2">
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                  destination.safetyVerification.verificationLevel === 'High' ? 'bg-green-100 text-green-600' : 
                  destination.safetyVerification.verificationLevel === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  {destination.safetyVerification.verificationLevel} Verification
                </div>
                <span className="text-sm text-gray-500 ml-2">
                  Updated {destination.safetyVerification.lastVerified}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                Safety information verified through multiple sources:
              </p>
              <ul className="space-y-1">
                {destination.safetyVerification.sources.map((source, idx) => (
                  <li key={idx} className="text-sm flex items-start">
                    <span className="text-green-500 mr-2">•</span>
                    <span>{source}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
        
        {/* Essential Local Safety Phrases - NEW */}
        {destination.safetyPhrasesInLocalLanguage && (
          <section className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-medium text-lg flex items-center">
              <Languages className="h-5 w-5 mr-2 text-primary" />
              Essential Safety Phrases
            </h3>
            <div className="mt-2 space-y-3">
              {destination.safetyPhrasesInLocalLanguage.map((item, idx) => (
                <div key={idx} className="border-b pb-2 last:border-b-0 last:pb-0">
                  <div className="flex justify-between items-center">
                    <p className="font-medium text-sm">{item.phrase}</p>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="h-7 text-xs"
                      onClick={() => {
                        toast({
                          title: "Listening to Phrase",
                          description: `Playing audio for: ${item.phrase}`
                        });
                      }}
                    >
                      <Volume2 className="h-3 w-3 mr-1" />
                      Listen
                    </Button>
                  </div>
                  <p className="text-sm text-primary">{item.translation}</p>
                  <p className="text-xs text-gray-500 mt-1">Pronunciation: {item.pronunciation}</p>
                </div>
              ))}
            </div>
          </section>
        )}
        
        {/* Gallery */}
        <section>
          <h2 className="text-xl font-semibold mb-3">Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {destination.gallery.map((image, index) => (
              <div key={index} className="h-48 rounded-lg overflow-hidden">
                <img 
                  src={image} 
                  alt={`${destination.name} ${index+1}`} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </section>
        
        {/* Tabs for Safety Info, Areas, Reviews */}
        <section>
          <Tabs defaultValue="safety">
            <TabsList className="w-full grid grid-cols-4">
              <TabsTrigger value="safety">Safety Tips</TabsTrigger>
              <TabsTrigger value="areas">Areas</TabsTrigger>
              <TabsTrigger value="contacts">Local Help</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            
            <TabsContent value="safety" className="mt-4">
              <Card>
                <CardContent className="p-4 space-y-4">
                  <div>
                    <h3 className="font-medium text-lg flex items-center">
                      <AlertTriangle className="h-5 w-5 mr-2 text-amber-500" />
                      Important Safety Tips
                    </h3>
                    <ul className="mt-2 space-y-2">
                      {destination.safetyTips.map((tip, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-medium text-lg flex items-center">
                      <Phone className="h-5 w-5 mr-2 text-primary" />
                      Emergency Contacts
                    </h3>
                    <div className="mt-2 space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Police:</span>
                        <span className="font-medium">{destination.emergencyInfo.police}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Medical Emergency:</span>
                        <span className="font-medium">{destination.emergencyInfo.medicalEmergency}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Tourist Police:</span>
                        <span className="font-medium">{destination.emergencyInfo.touristPolice}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Embassy Contact:</span>
                        <span className="font-medium">{destination.emergencyInfo.embassy}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="areas" className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-medium text-lg flex items-center text-green-600">
                    <CheckCircle className="h-5 w-5 mr-2" />
                    Recommended Areas
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {destination.safeAreas.map((area, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant="outline" 
                    className="w-full mt-4 text-sm"
                    onClick={() => {
                      toast({
                        title: "Map View",
                        description: "This would open an interactive map highlighting safe areas"
                      });
                    }}
                  >
                    <MapIcon className="h-4 w-4 mr-2" />
                    View Safe Areas on Map
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-medium text-lg flex items-center text-amber-600">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Areas to Exercise Caution
                  </h3>
                  <ul className="mt-2 space-y-2">
                    {destination.areasToAvoid.map((area, index) => (
                      <li key={index} className="flex items-start">
                        <span className="text-amber-600 mr-2">!</span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 text-sm text-gray-600 bg-amber-50 p-3 rounded-md">
                    <p>These areas may be safe during certain hours or in specific circumstances. Always use your judgment and stay aware of your surroundings.</p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            {/* Local Safety Contacts - NEW */}
            <TabsContent value="contacts" className="mt-4">
              <Card>
                <CardContent className="p-4">
                  <h3 className="font-medium text-lg mb-3">Local Women's Safety Resources</h3>
                  {destination.localSafetyContacts ? (
                    <div className="space-y-3">
                      {destination.localSafetyContacts.map((contact, idx) => (
                        <div key={idx} className="flex items-center justify-between border-b pb-3 last:border-b-0 last:pb-0">
                          <div>
                            <p className="font-medium">{contact.name}</p>
                            <p className="text-sm text-gray-500">{contact.distance} away</p>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="h-8"
                            onClick={() => {
                              toast({
                                title: "Calling Contact",
                                description: `Connecting to ${contact.name}`
                              });
                            }}
                          >
                            <Phone className="h-3 w-3 mr-1" />
                            {contact.phone}
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-center py-6">No local women's safety resources available for this destination.</p>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="reviews" className="mt-4">
              <Card>
                <CardContent className="p-4 space-y-4">
                  {destination.reviews.map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-b-0 last:pb-0">
                      <div className="flex justify-between items-center">
                        <div className="flex items-center">
                          <div className="h-8 w-8 bg-primary/20 rounded-full flex items-center justify-center mr-2">
                            <User className="h-4 w-4 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-medium">{review.user}</h4>
                            <div className="text-xs text-gray-500">{review.date}</div>
                          </div>
                        </div>
                        <div className="flex items-center bg-amber-50 px-2 py-1 rounded-full">
                          <Star className="h-3 w-3 text-amber-500 mr-1 fill-amber-500" />
                          <span className="text-xs font-medium">{review.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-700 mt-2 text-sm">{review.content}</p>
                      {/* Verification Badge - NEW */}
                      <div className="mt-2">
                        <Badge variant="outline" className="bg-green-50 border-green-200 text-green-700 text-xs">
                          <CircleCheck className="h-3 w-3 mr-1" />
                          Verified Female Traveler
                        </Badge>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full text-sm">
                    View All Reviews
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </section>
        
        {/* Battery Saving Mode Toggle - NEW */}
        <section className="bg-white rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <BatteryCharging className="h-5 w-5 mr-2 text-primary" />
              <div>
                <h3 className="font-medium">Battery Saving Mode</h3>
                <p className="text-xs text-gray-500">Reduces updates while preserving critical safety features</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => {
                toast({
                  title: "Battery Saving Mode",
                  description: "Battery saving mode activated. Some features will update less frequently."
                });
              }}
            >
              Enable
            </Button>
          </div>
        </section>
        
        {/* Safe Accommodations */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-semibold">Safe Accommodations</h2>
            <Button 
              variant="ghost" 
              size="sm" 
              className="text-primary flex items-center"
            >
              <span>View all</span>
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {destination.accommodations.map((accommodation) => (
              <Card 
                key={accommodation.id}
                className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
              >
                <div className="h-40 relative">
                  <img
                    src={accommodation.image}
                    alt={accommodation.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <div className={`bg-white px-2 py-1 rounded-full font-medium text-sm flex items-center ${
                      accommodation.safetyScore >= 90 ? 'text-green-600' : 
                      accommodation.safetyScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                    }`}>
                      <Shield className="h-4 w-4 mr-1" />
                      {accommodation.safetyScore}
                    </div>
                  </div>
                  <div className="absolute top-2 left-2">
                    <div className="bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded-full">
                      {accommodation.type}
                    </div>
                  </div>
                  {/* Safety Certification Badge - NEW */}
                  <div className="absolute bottom-2 left-2">
                    <Badge className="bg-purple-600 text-white text-xs border-0">
                      <CircleCheck className="h-3 w-3 mr-1" />
                      Preto Certified
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-medium">{accommodation.name}</h3>
                  <div className="flex justify-between mt-2">
                    <span className="text-sm text-gray-600">From $120/night</span>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Verified Safe
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      
      {/* Navigation Bar */}
      <DashboardNavigation />
    </div>
  );
};

export default DestinationDetail;
