
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  ArrowLeft, Shield, MapPin, Clock, Calendar, Globe, 
  User, Star, Heart, Share2, Info, AlertCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";
import DashboardNavigation from "@/components/dashboard/DashboardNavigation";

// Mock destination data
const mockDestination = {
  id: "1",
  name: "Barcelona",
  country: "Spain",
  image: "https://source.unsplash.com/random/800x400/?barcelona",
  safetyScore: 92,
  description: "Barcelona, the cosmopolitan capital of Spain's Catalonia region, is known for its art and architecture. The fantastical Sagrada Família church and other modernist landmarks designed by Antoni Gaudí dot the city. Museu Picasso and Fundació Joan Miró feature modern art by their namesakes. City history museum MUHBA includes several Roman archaeological sites.",
  tags: ["Urban", "Beach", "Nightlife"],
  bestTimeToVisit: "April to June, September to November",
  languages: ["Spanish", "Catalan"],
  currency: "Euro (€)",
  timezone: "Central European Time (GMT+1)",
  emergencyNumber: "112",
  safetyTips: [
    "Be aware of pickpockets in tourist areas and on public transportation",
    "Avoid La Rambla and Gothic Quarter late at night if alone",
    "Keep valuables secured and out of sight",
    "Use official taxis or verified rideshare services"
  ],
  accommodations: [
    { id: "a1", name: "Women's Hostel Barcelona", type: "Hostel", safetyScore: 94, verified: true },
    { id: "a2", name: "Casa Camper Hotel", type: "Hotel", safetyScore: 96, verified: true },
    { id: "a3", name: "Eixample Apartment", type: "Apartment", safetyScore: 90, verified: false }
  ],
  activities: [
    { id: "act1", name: "Sagrada Família Tour", type: "Cultural", safetyScore: 98, verified: true },
    { id: "act2", name: "Cooking Class", type: "Food & Drink", safetyScore: 95, verified: true },
    { id: "act3", name: "Beach Day at Barceloneta", type: "Outdoor", safetyScore: 88, verified: false }
  ]
};

const DestinationDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  
  // In a real app, we would fetch the destination data based on the id
  const destination = mockDestination;
  
  const handleSave = () => {
    setIsSaved(!isSaved);
    toast({
      title: isSaved ? "Removed from saved" : "Added to saved",
      description: isSaved ? 
        `${destination.name} has been removed from your saved places.` : 
        `${destination.name} has been added to your saved places.`,
    });
  };
  
  const handleShare = () => {
    toast({
      title: "Share this destination",
      description: "Sharing functionality would be implemented here.",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50 pb-16">
      {/* Image Header */}
      <div className="relative h-64 bg-gray-300">
        <img 
          src={destination.image} 
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent">
          <Button 
            variant="ghost" 
            size="icon"
            className="text-white hover:bg-black/20"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="h-6 w-6" />
          </Button>
          <div className="flex space-x-2">
            <Button 
              variant="ghost" 
              size="icon"
              className="text-white hover:bg-black/20"
              onClick={handleSave}
            >
              <Heart className={`h-6 w-6 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-white hover:bg-black/20"
              onClick={handleShare}
            >
              <Share2 className="h-6 w-6" />
            </Button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
          <h1 className="text-2xl font-bold">{destination.name}</h1>
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            <span>{destination.country}</span>
          </div>
        </div>
      </div>
      
      {/* Safety Score Badge */}
      <div className="relative mx-4 -mt-6 z-10">
        <div className="bg-white rounded-lg shadow-md p-3 flex justify-between items-center">
          <div className="flex items-center">
            <Shield className={`h-10 w-10 ${
              destination.safetyScore >= 90 ? 'text-green-500' : 
              destination.safetyScore >= 80 ? 'text-yellow-500' : 'text-red-500'
            } mr-3`} />
            <div>
              <div className="text-xl font-bold">{destination.safetyScore}</div>
              <div className="text-xs text-gray-500">Safety Score</div>
            </div>
          </div>
          <Badge className="bg-primary/90">
            Verified by 124 women
          </Badge>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 space-y-6">
        {/* Tabs */}
        <Tabs defaultValue="overview" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-3 w-full">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="safety">Safety</TabsTrigger>
            <TabsTrigger value="stay">Where to Stay</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h2 className="text-lg font-medium mb-2">About</h2>
              <p className="text-gray-700">{destination.description}</p>
              
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="flex items-start">
                  <Clock className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium">Best Time to Visit</h3>
                    <p className="text-xs text-gray-600">{destination.bestTimeToVisit}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Globe className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium">Languages</h3>
                    <p className="text-xs text-gray-600">{destination.languages.join(", ")}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Calendar className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium">Time Zone</h3>
                    <p className="text-xs text-gray-600">{destination.timezone}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <AlertCircle className="h-5 w-5 text-gray-500 mr-2 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium">Emergency Number</h3>
                    <p className="text-xs text-gray-600">{destination.emergencyNumber}</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h2 className="text-lg font-medium mb-2">Popular Activities</h2>
              <div className="space-y-3">
                {destination.activities.map(activity => (
                  <div key={activity.id} className="flex justify-between items-center">
                    <div>
                      <h3 className="font-medium">{activity.name}</h3>
                      <p className="text-xs text-gray-600">{activity.type}</p>
                    </div>
                    <div className="flex items-center">
                      {activity.verified && (
                        <Badge variant="outline" className="mr-2 border-primary/30 bg-primary/5">
                          <User className="h-3 w-3 mr-1 text-primary" /> Verified
                        </Badge>
                      )}
                      <Badge className={`${
                        activity.safetyScore >= 90 ? 'bg-green-500' : 
                        activity.safetyScore >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                      } text-white`}>
                        <Shield className="h-3 w-3 mr-1" /> {activity.safetyScore}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="safety" className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h2 className="text-lg font-medium mb-2">Safety Tips</h2>
              <ul className="space-y-2">
                {destination.safetyTips.map((tip, index) => (
                  <li key={index} className="flex items-start">
                    <Info className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h2 className="text-lg font-medium mb-2">Community Safety Reviews</h2>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-primary/20 rounded-full w-10 h-10 flex items-center justify-center mr-3">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center">
                      <h3 className="font-medium">Sarah T.</h3>
                      <span className="text-xs text-gray-500 ml-2">2 weeks ago</span>
                    </div>
                    <div className="flex items-center mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`h-4 w-4 ${star <= 4 ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-700 mt-1">
                      I felt very safe walking around the Gothic Quarter during the day. Great public transport too. Just be mindful of your belongings in crowded areas.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-primary/20 rounded-full w-10 h-10 flex items-center justify-center mr-3">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center">
                      <h3 className="font-medium">Melissa K.</h3>
                      <span className="text-xs text-gray-500 ml-2">1 month ago</span>
                    </div>
                    <div className="flex items-center mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`h-4 w-4 ${star <= 5 ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-sm text-gray-700 mt-1">
                      Excellent safety infrastructure and well-lit streets. I traveled solo and always felt comfortable, even in the evening. Locals were helpful when I needed directions.
                    </p>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full">
                  View all 28 safety reviews
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="stay" className="space-y-4">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h2 className="text-lg font-medium mb-2">Recommended Accommodations</h2>
              <div className="space-y-4">
                {destination.accommodations.map(accommodation => (
                  <div key={accommodation.id} className="border border-gray-200 rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{accommodation.name}</h3>
                        <p className="text-xs text-gray-600">{accommodation.type}</p>
                      </div>
                      <div className="flex items-center">
                        {accommodation.verified && (
                          <Badge variant="outline" className="mr-2 border-primary/30 bg-primary/5">
                            <User className="h-3 w-3 mr-1 text-primary" /> Verified
                          </Badge>
                        )}
                        <Badge className={`${
                          accommodation.safetyScore >= 90 ? 'bg-green-500' : 
                          accommodation.safetyScore >= 80 ? 'bg-yellow-500' : 'bg-red-500'
                        } text-white`}>
                          <Shield className="h-3 w-3 mr-1" /> {accommodation.safetyScore}
                        </Badge>
                      </div>
                    </div>
                    <div className="mt-3 flex justify-between">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                      <Button size="sm">
                        Book Now
                      </Button>
                    </div>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full">
                  View all accommodations
                </Button>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Navigation Bar */}
      <DashboardNavigation />
    </div>
  );
};

export default DestinationDetail;
