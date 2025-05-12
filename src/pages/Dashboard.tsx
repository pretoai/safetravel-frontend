
import React, { useState, useEffect } from "react";
import { 
  Search, Bell, User, Shield, MapPin, Clock, Heart, 
  Compass, Info, Star, TrendingUp, Settings, AlertCircle 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/hooks/use-toast";
import DashboardNavigation from "@/components/dashboard/DashboardNavigation";
import SafetyCheckInWidget from "@/components/dashboard/SafetyCheckInWidget";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useNavigate } from "react-router-dom";
import { 
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

const Dashboard = () => {
  const navigate = useNavigate();
  const [isEmergencyVisible, setIsEmergencyVisible] = useState(false);
  const [showTooltips, setShowTooltips] = useState(false);
  
  // Mock data - in a real app this would come from an API or state management
  const userData = {
    firstName: "Sarah",
    avatarUrl: null,
    nextCheckIn: new Date(Date.now() + 60 * 60 * 1000), // 1 hour from now
    safetyScore: 87
  };
  
  const recentDestinations = [
    { id: "1", name: "Barcelona", image: "https://source.unsplash.com/random/300x200/?barcelona", safetyScore: 92 },
    { id: "2", name: "Tokyo", image: "https://source.unsplash.com/random/300x200/?tokyo", safetyScore: 95 },
    { id: "3", name: "Istanbul", image: "https://source.unsplash.com/random/300x200/?istanbul", safetyScore: 83 },
    { id: "4", name: "New York", image: "https://source.unsplash.com/random/300x200/?newyork", safetyScore: 79 }
  ];
  
  const savedItems = [
    { id: "1", name: "Hostel Catalonia", image: "https://source.unsplash.com/random/300x200/?hostel", safetyScore: 89, type: "accommodation", verified: true },
    { id: "2", name: "Barcelona Food Tour", image: "https://source.unsplash.com/random/300x200/?foodtour", safetyScore: 94, type: "activity", verified: true },
    { id: "3", name: "Kyoto Gardens", image: "https://source.unsplash.com/random/300x200/?kyotogarden", safetyScore: 97, type: "attraction", verified: true },
    { id: "4", name: "Istanbul Market", image: "https://source.unsplash.com/random/300x200/?market", safetyScore: 82, type: "attraction", verified: false }
  ];
  
  const recommendations = [
    { id: "1", name: "Florence", image: "https://source.unsplash.com/random/300x200/?florence", safetyScore: 91, type: "destination" },
    { id: "2", name: "Women's Hostel Vienna", image: "https://source.unsplash.com/random/300x200/?hostel", safetyScore: 96, type: "accommodation", verified: true },
    { id: "3", name: "Stockholm Walking Tour", image: "https://source.unsplash.com/random/300x200/?stockholm", safetyScore: 94, type: "activity", verified: true }
  ];
  
  const safetyTips = [
    "Always share your itinerary with a trusted contact before exploring a new area.",
    "Consider booking accommodations with 24-hour front desk service for added security.",
    "Research local transportation options before arriving at your destination.",
    "Keep digital copies of your important documents in a secure cloud storage."
  ];

  useEffect(() => {
    // Check if this is the user's first visit to the dashboard
    const isFirstVisit = !localStorage.getItem('dashboardVisited');
    
    if (isFirstVisit) {
      // Show tooltips after a short delay
      const timer = setTimeout(() => {
        setShowTooltips(true);
        localStorage.setItem('dashboardVisited', 'true');
        
        toast({
          title: "Welcome to your dashboard!",
          description: "Explore the features to help you travel safely.",
        });
      }, 1000);
      
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/search');
  };

  const toggleEmergencyOptions = () => {
    setIsEmergencyVisible(!isEmergencyVisible);
  };

  const handleEmergencyAction = (actionType: string) => {
    // In a real app, this would trigger the appropriate emergency response
    toast({
      title: "Emergency Action Triggered",
      description: `${actionType} has been activated. This would trigger a response in a real app.`,
      variant: "destructive",
    });
    setIsEmergencyVisible(false);
  };

  const viewDestination = (id: string) => {
    navigate(`/destination/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h1 className="text-xl font-bold font-montserrat text-primary">Preto.ai</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <TooltipProvider open={showTooltips}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="relative">
                    <Bell className="h-5 w-5 text-gray-600 cursor-pointer hover:text-primary transition-colors" />
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">2</span>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>View your notifications and alerts</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            <TooltipProvider open={showTooltips}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className="relative">
                    <Avatar className="h-8 w-8 cursor-pointer">
                      {userData.avatarUrl ? (
                        <AvatarImage src={userData.avatarUrl} alt={userData.firstName} />
                      ) : (
                        <AvatarFallback className="bg-primary/20 text-primary">
                          {userData.firstName?.charAt(0) || "U"}
                        </AvatarFallback>
                      )}
                    </Avatar>
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Manage your profile and settings</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Welcome Section */}
        <section className="bg-white rounded-xl shadow-sm p-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-medium">Welcome back, {userData.firstName}</h2>
            <p className="text-gray-600">Your next check-in is in {Math.round((userData.nextCheckIn.getTime() - Date.now()) / (1000 * 60))} minutes</p>
          </div>
          
          {/* Emergency Button (Discreet but accessible) */}
          <TooltipProvider open={showTooltips}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="relative">
                  <Button 
                    variant="outline" 
                    className="border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
                    onClick={toggleEmergencyOptions}
                  >
                    <AlertCircle className="mr-2 h-4 w-4" /> Assistance
                  </Button>
                  
                  {isEmergencyVisible && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-100 p-3 z-50 animate-fade-in">
                      <h3 className="text-sm font-medium mb-2">Need assistance?</h3>
                      <div className="space-y-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="w-full justify-start" 
                          onClick={() => handleEmergencyAction("Local emergency services")}
                        >
                          <AlertCircle className="mr-2 h-3 w-3" /> Local emergency services
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full justify-start"
                          onClick={() => handleEmergencyAction("Contact safety network")}
                        >
                          <User className="mr-2 h-3 w-3" /> Contact safety network
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full justify-start"
                          onClick={() => handleEmergencyAction("Share location with contacts")}
                        >
                          <MapPin className="mr-2 h-3 w-3" /> Share location with contacts
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </TooltipTrigger>
              <TooltipContent side="left">
                <p>Access emergency assistance options</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </section>
        
        {/* Quick Search & Safety Check-In */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Quick Search */}
          <TooltipProvider open={showTooltips}>
            <Tooltip>
              <TooltipTrigger asChild>
                <form onSubmit={handleSearch} className="md:col-span-2">
                  <div className="relative">
                    <Input 
                      placeholder="Search for destinations, accommodations, or activities..." 
                      className="pl-10 py-6 rounded-xl" 
                    />
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  </div>
                </form>
              </TooltipTrigger>
              <TooltipContent>
                <p>Search for safe destinations and accommodations</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          
          {/* Safety Check-In Widget */}
          <TooltipProvider open={showTooltips}>
            <Tooltip>
              <TooltipTrigger asChild>
                <div>
                  <SafetyCheckInWidget />
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Check in regularly to let your contacts know you're safe</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        
        {/* Recently Viewed Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">Recently Viewed</h2>
            <Button variant="ghost" className="text-sm text-primary">View All</Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {recentDestinations.map(destination => (
              <Card 
                key={destination.id} 
                className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => viewDestination(destination.id)}
              >
                <div className="relative h-40">
                  <img 
                    src={destination.image} 
                    alt={destination.name}
                    className="absolute inset-0 w-full h-full object-cover" 
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className={`${destination.safetyScore >= 90 ? 'bg-green-500' : 
                      destination.safetyScore >= 80 ? 'bg-yellow-500' : 'bg-red-500'} text-white`}>
                      <Shield className="h-3 w-3 mr-1" /> {destination.safetyScore}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium">{destination.name}</h3>
                  <p className="text-sm text-gray-600">
                    <MapPin className="h-3 w-3 inline mr-1" />
                    Destination
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Saved Items Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">Saved Items</h2>
            <Button variant="ghost" className="text-sm text-primary">View All</Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {savedItems.map(item => (
              <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-40">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover" 
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className={`${item.safetyScore >= 90 ? 'bg-green-500' : 
                      item.safetyScore >= 80 ? 'bg-yellow-500' : 'bg-red-500'} text-white`}>
                      <Shield className="h-3 w-3 mr-1" /> {item.safetyScore}
                    </Badge>
                  </div>
                  {item.verified && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-primary/90 text-white">
                        <User className="h-3 w-3 mr-1" /> Verified
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-xs text-gray-600 capitalize">
                        {item.type === 'accommodation' && <><MapPin className="h-3 w-3 inline mr-1" /> {item.type}</>}
                        {item.type === 'activity' && <><Clock className="h-3 w-3 inline mr-1" /> {item.type}</>}
                        {item.type === 'attraction' && <><MapPin className="h-3 w-3 inline mr-1" /> {item.type}</>}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Heart className="h-4 w-4 text-red-500 fill-red-500" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Recommended For You Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">Recommended For You</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recommendations.map(item => (
              <Card key={item.id} className="overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-40">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover" 
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className={`${item.safetyScore >= 90 ? 'bg-green-500' : 
                      item.safetyScore >= 80 ? 'bg-yellow-500' : 'bg-red-500'} text-white`}>
                      <Shield className="h-3 w-3 mr-1" /> {item.safetyScore}
                    </Badge>
                  </div>
                  {item.verified && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-primary/90 text-white">
                        <User className="h-3 w-3 mr-1" /> Verified
                      </Badge>
                    </div>
                  )}
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-xs text-gray-600 capitalize">
                    {item.type === 'destination' && <><Compass className="h-3 w-3 inline mr-1" /> {item.type}</>}
                    {item.type === 'accommodation' && <><MapPin className="h-3 w-3 inline mr-1" /> {item.type}</>}
                    {item.type === 'activity' && <><Clock className="h-3 w-3 inline mr-1" /> {item.type}</>}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
        
        {/* Safety Tip Section */}
        <section className="bg-white rounded-xl shadow-sm p-4 border-l-4 border-primary">
          <div className="flex items-start">
            <Info className="h-5 w-5 text-primary mr-3 mt-0.5" />
            <div>
              <h3 className="font-medium mb-1">Safety Tip</h3>
              <p className="text-gray-700 text-sm">{safetyTips[Math.floor(Math.random() * safetyTips.length)]}</p>
              <Button variant="link" className="text-primary p-0 mt-1 h-auto text-sm">View more safety tips</Button>
            </div>
          </div>
        </section>
      </main>
      
      {/* Navigation Bar */}
      <DashboardNavigation />
    </div>
  );
};

export default Dashboard;
