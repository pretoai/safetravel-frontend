import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, Search, PlusCircle, MessageSquare, Users, 
  Shield, Map, User, Heart, Globe, Settings, Bell
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import { 
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent
} from "@/components/ui/chart";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend
} from "recharts";
import DashboardNavigation from "@/components/dashboard/DashboardNavigation";

// Temporary mock data
const categories = [
  { 
    id: 1, 
    name: "Destination Advice", 
    icon: "Globe", 
    description: "Safety tips for specific destinations", 
    threads: 243, 
    lastActivity: "10m ago",
    value: "destination-advice"
  },
  { 
    id: 2, 
    name: "Safety Tips", 
    icon: "Shield", 
    description: "General safety advice for travelers", 
    threads: 187, 
    lastActivity: "35m ago",
    value: "safety-tips"
  },
  { 
    id: 3, 
    name: "Solo Travel", 
    icon: "User", 
    description: "Experiences and advice for solo travelers", 
    threads: 152, 
    lastActivity: "2h ago",
    value: "solo-travel"
  },
  { 
    id: 4, 
    name: "Emergency Help", 
    icon: "AlertTriangle", 
    description: "Urgent assistance and emergency situations", 
    threads: 67, 
    lastActivity: "4h ago",
    urgent: true,
    value: "emergency-help"
  },
  { 
    id: 5, 
    name: "Travel Buddies", 
    icon: "Users", 
    description: "Find companions for your journeys", 
    threads: 118, 
    lastActivity: "6h ago",
    value: "travel-buddies"
  },
  { 
    id: 6, 
    name: "General Discussion", 
    icon: "MessageSquare", 
    description: "Other travel-related conversations", 
    threads: 201, 
    lastActivity: "10h ago",
    value: "general-discussion"
  },
];

const trendingThreads = [
  {
    id: 1,
    title: "Safety tips for solo travel in Barcelona",
    poster: "Emma_Travels",
    replies: 24,
    views: 385,
    lastActivity: "20m ago",
    verified: true,
    category: "Destination Advice"
  },
  {
    id: 2,
    title: "Anyone in Tokyo next week?",
    poster: "JapanExplorer",
    replies: 18,
    views: 217,
    lastActivity: "1h ago",
    category: "Travel Buddies"
  },
  {
    id: 3,
    title: "How to handle harassment in public transportation",
    poster: "SafetyFirst",
    replies: 42,
    views: 891,
    lastActivity: "4h ago",
    verified: true,
    category: "Safety Tips"
  },
  {
    id: 4,
    title: "Lost passport in Paris - what I learned",
    poster: "ParisAdventurer",
    replies: 37,
    views: 723,
    lastActivity: "8h ago",
    category: "General Discussion"
  },
  {
    id: 5,
    title: "Emergency contacts for Southeast Asia",
    poster: "AsiaExplorer",
    replies: 29,
    views: 542,
    lastActivity: "12h ago",
    verified: true,
    category: "Emergency Help"
  }
];

// Chart data for safety analytics
const safetyAnalyticsConfig = {
  harassment: { color: "#E5DEFF" },
  theft: { color: "#D3E4FD" },
  transportation: { color: "#FEF7CD" },
  accommodation: { color: "#F2FCE2" },
  overall: { color: "#9b87f5" },
};

const safetyAnalyticsData = [
  {
    name: "Europe",
    harassment: 2.3,
    theft: 2.1,
    transportation: 1.5,
    accommodation: 1.2,
    overall: 1.8
  },
  {
    name: "North America",
    harassment: 1.9,
    theft: 2.4,
    transportation: 1.4,
    accommodation: 1.3,
    overall: 1.7
  },
  {
    name: "Asia",
    harassment: 2.5,
    theft: 1.8,
    transportation: 2.2,
    accommodation: 1.6,
    overall: 2.0
  },
  {
    name: "South America",
    harassment: 2.7,
    theft: 2.6,
    transportation: 2.4,
    accommodation: 1.9,
    overall: 2.4
  },
  {
    name: "Africa",
    harassment: 2.6,
    theft: 2.3,
    transportation: 2.5,
    accommodation: 2.1,
    overall: 2.4
  },
  {
    name: "Oceania",
    harassment: 1.7,
    theft: 1.9,
    transportation: 1.3,
    accommodation: 1.2,
    overall: 1.5
  },
];

// Notification data
const notifications = [
  {
    id: 1,
    type: "reply",
    content: "SafetyFirst replied to your post about transportation",
    time: "10 minutes ago",
    read: false
  },
  {
    id: 2,
    type: "like",
    content: "WorldTraveler liked your comment",
    time: "2 hours ago",
    read: false
  },
  {
    id: 3,
    type: "mention",
    content: "You were mentioned in 'Safety tips for Bangkok'",
    time: "5 hours ago",
    read: true
  },
  {
    id: 4,
    type: "alert",
    content: "Safety alert: Protest reported near your location",
    time: "1 day ago",
    read: true
  }
];

// Component for rendering the icon dynamically
const DynamicIcon = ({ iconName }: { iconName: string }) => {
  const iconMap: Record<string, React.ReactNode> = {
    "Globe": <Globe className="h-6 w-6 text-[#9b87f5]" />,
    "Shield": <Shield className="h-6 w-6 text-[#20B2AA]" />,
    "User": <User className="h-6 w-6 text-[#9b87f5]" />,
    "AlertTriangle": <Shield className="h-6 w-6 text-[#F44336]" />,
    "Users": <Users className="h-6 w-6 text-[#9b87f5]" />,
    "MessageSquare": <MessageSquare className="h-6 w-6 text-[#9b87f5]" />,
  };

  return iconMap[iconName] || <MessageSquare className="h-6 w-6 text-[#9b87f5]" />;
};

const Community = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("discussions");
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  
  // Filter threads based on search query
  const filteredThreads = trendingThreads.filter(thread => 
    searchQuery === "" || 
    thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    thread.poster.toLowerCase().includes(searchQuery.toLowerCase()) ||
    thread.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreatePost = () => {
    navigate('/create-post');
  };
  
  const toggleNotifications = () => {
    setShowNotifications(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F8]">
      {/* Header */}
      <div className="bg-white py-4 px-5 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <Button 
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          className="mr-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-semibold">Community</h1>
        <div className="flex gap-2">
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleNotifications}
              className="relative"
            >
              <Bell className="h-5 w-5" />
              {notifications.some(n => !n.read) && (
                <span className="absolute top-0 right-0 h-2.5 w-2.5 bg-red-500 rounded-full"></span>
              )}
            </Button>
            
            {/* Notifications dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg z-20 overflow-hidden">
                <div className="p-3 border-b border-gray-100 flex justify-between items-center">
                  <h3 className="font-medium">Notifications</h3>
                  <Button variant="ghost" size="sm" className="text-xs h-7">
                    Mark all as read
                  </Button>
                </div>
                <div className="max-h-[350px] overflow-y-auto">
                  {notifications.length > 0 ? (
                    notifications.map(notification => (
                      <div 
                        key={notification.id} 
                        className={`p-3 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${!notification.read ? 'bg-blue-50' : ''}`}
                      >
                        <div className="flex gap-3">
                          <div className={`p-2 rounded-full h-min
                            ${notification.type === 'reply' ? 'bg-[#E5DEFF]' : ''}
                            ${notification.type === 'like' ? 'bg-[#FFDEE2]' : ''}
                            ${notification.type === 'mention' ? 'bg-[#D3E4FD]' : ''}
                            ${notification.type === 'alert' ? 'bg-[#FEF7CD]' : ''}
                          `}>
                            {notification.type === 'reply' && <MessageSquare className="h-4 w-4 text-[#9b87f5]" />}
                            {notification.type === 'like' && <Heart className="h-4 w-4 text-pink-500" />}
                            {notification.type === 'mention' && <User className="h-4 w-4 text-blue-500" />}
                            {notification.type === 'alert' && <Shield className="h-4 w-4 text-amber-500" />}
                          </div>
                          <div>
                            <p className="text-sm text-gray-700">{notification.content}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-6 text-center">
                      <Bell className="h-8 w-8 mx-auto text-gray-300 mb-2" />
                      <p className="text-gray-500">No notifications yet</p>
                    </div>
                  )}
                </div>
                <div className="p-3 border-t border-gray-100 text-center">
                  <Button variant="link" size="sm" className="text-xs" onClick={() => navigate('/settings')}>
                    Notification Settings
                  </Button>
                </div>
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCreatePost}
          >
            <PlusCircle className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container max-w-4xl mx-auto px-4 py-6 pb-24">
        {/* Welcome Section */}
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-semibold mb-1">Welcome to the Community</h2>
              <p className="text-gray-600">Connect with fellow travelers, share experiences, and stay safe together.</p>
            </div>
            <Button 
              onClick={() => navigate('/community-guidelines')}
              variant="outline"
              className="text-[#9b87f5] border-[#9b87f5] hover:bg-[#9b87f5]/10"
            >
              Community Guidelines
            </Button>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 flex gap-4">
            <div>
              <p className="text-sm text-gray-500">Posts</p>
              <p className="font-semibold">12</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Likes</p>
              <p className="font-semibold">47</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Joined</p>
              <p className="font-semibold">Aug 2023</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs 
          value={activeTab} 
          onValueChange={setActiveTab}
          className="w-full mb-6"
        >
          <TabsList className="grid grid-cols-3 mb-6">
            <TabsTrigger value="discussions" className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4" />
              <span>Discussions</span>
            </TabsTrigger>
            <TabsTrigger value="safety" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              <span>Safety</span>
            </TabsTrigger>
            <TabsTrigger value="network" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>My Network</span>
            </TabsTrigger>
          </TabsList>

          {/* Discussions Tab */}
          <TabsContent value="discussions" className="space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <Input 
                placeholder="Search discussions..." 
                className="pl-10 bg-white"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Categories Section */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-lg font-medium">Categories</h3>
                <Button variant="link" size="sm" className="text-[#9b87f5]">
                  View All
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.slice(0, 6).map(category => (
                  <Card 
                    key={category.id} 
                    className={`${category.urgent ? 'border-l-4 border-l-[#F44336]' : ''} cursor-pointer hover:shadow-md transition-shadow`}
                    onClick={() => navigate(`/category/${category.value}`)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <DynamicIcon iconName={category.icon} />
                        <Badge variant={category.urgent ? "destructive" : "outline"}>
                          {category.threads} threads
                        </Badge>
                      </div>
                      <CardTitle className="text-lg mt-2">{category.name}</CardTitle>
                      <CardDescription>{category.description}</CardDescription>
                    </CardHeader>
                    <CardFooter className="pt-0 text-xs text-gray-500">
                      Last activity {category.lastActivity}
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </div>

            {/* Trending Threads */}
            <div>
              <h3 className="text-lg font-medium mb-3">Trending Discussions</h3>
              <div className="space-y-3">
                {filteredThreads.length > 0 ? (
                  filteredThreads.map(thread => (
                    <Card 
                      key={thread.id} 
                      className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                      onClick={() => navigate(`/thread/${thread.id}`)}
                    >
                      <div className="flex">
                        <div 
                          className={`w-2 h-full self-stretch flex-shrink-0 
                            ${thread.category === 'Safety Tips' ? 'bg-[#20B2AA]' : ''}
                            ${thread.category === 'Destination Advice' ? 'bg-[#9b87f5]' : ''}
                            ${thread.category === 'Emergency Help' ? 'bg-[#F44336]' : ''}
                            ${thread.category === 'Travel Buddies' ? 'bg-[#FEF7CD]' : ''}
                            ${thread.category === 'General Discussion' ? 'bg-gray-300' : ''}
                          `}
                        />
                        <div className="flex-1">
                          <CardHeader className="pb-2">
                            <div className="flex justify-between">
                              <div className="flex gap-2 items-center">
                                <Badge variant="outline" className="text-xs">
                                  {thread.category}
                                </Badge>
                                {thread.verified && (
                                  <Badge variant="secondary" className="bg-[#E5DEFF] text-[#9b87f5] text-xs">
                                    Verified
                                  </Badge>
                                )}
                              </div>
                              <span className="text-xs text-gray-500">{thread.lastActivity}</span>
                            </div>
                            <CardTitle className="text-base mt-1 hover:text-[#9b87f5]">
                              {thread.title}
                            </CardTitle>
                            <CardDescription className="text-sm">
                              Posted by @{thread.poster}
                            </CardDescription>
                          </CardHeader>
                          <CardFooter className="py-2 pt-0 flex justify-between text-xs text-gray-500">
                            <div className="flex gap-4">
                              <span>{thread.replies} replies</span>
                              <span>{thread.views} views</span>
                            </div>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-xs h-7 px-2 text-[#9b87f5] hover:text-[#9b87f5] hover:bg-[#9b87f5]/10"
                            >
                              View
                            </Button>
                          </CardFooter>
                        </div>
                      </div>
                    </Card>
                  ))
                ) : (
                  <Card className="p-10 text-center">
                    <MessageSquare className="h-10 w-10 mx-auto text-gray-300 mb-3" />
                    <p className="text-gray-500">No threads found matching your search.</p>
                    <Button 
                      variant="outline" 
                      className="mt-4"
                      onClick={() => setSearchQuery("")}
                    >
                      Clear Search
                    </Button>
                  </Card>
                )}
              </div>
              <Button 
                variant="outline" 
                className="w-full mt-4"
                onClick={() => navigate('/category/general-discussion')}
              >
                Load More
              </Button>
            </div>
          </TabsContent>

          {/* Safety Tab */}
          <TabsContent value="safety" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-[#20B2AA]" />
                    Safety Analytics
                  </div>
                </CardTitle>
                <CardDescription>
                  Community-reported safety metrics by region (lower is better)
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                {/* Fixed chart implementation */}
                <ChartContainer 
                  className="aspect-[4/3] mt-4" 
                  config={safetyAnalyticsConfig}
                >
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={safetyAnalyticsData}>
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="harassment" fill="#E5DEFF" />
                      <Bar dataKey="theft" fill="#D3E4FD" />
                      <Bar dataKey="transportation" fill="#FEF7CD" />
                      <Bar dataKey="accommodation" fill="#F2FCE2" />
                      <Bar dataKey="overall" fill="#9b87f5" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle>
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-[#F44336]" />
                    Emergency Resources
                  </div>
                </CardTitle>
                <CardDescription>
                  Quick access to essential emergency information
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-red-50 p-3 rounded-md border border-red-100 flex justify-between items-center">
                    <div>
                      <h4 className="font-medium text-red-700">Local Emergency Number</h4>
                      <p className="text-sm text-gray-600">Call local emergency services</p>
                    </div>
                    <Button 
                      className="bg-red-600 hover:bg-red-700"
                      onClick={() => toast({
                        title: "Emergency Services",
                        description: "This would display the local emergency number based on your location"
                      })}
                    >
                      Call
                    </Button>
                  </div>
                  
                  <div className="bg-amber-50 p-3 rounded-md border border-amber-100 flex justify-between items-center">
                    <div>
                      <h4 className="font-medium text-amber-700">Embassy Contact</h4>
                      <p className="text-sm text-gray-600">Find your embassy contact information</p>
                    </div>
                    <Button 
                      variant="outline"
                      className="border-amber-500 text-amber-700"
                      onClick={() => navigate('/safety-analysis')}
                    >
                      Find
                    </Button>
                  </div>
                  
                  <div className="bg-blue-50 p-3 rounded-md border border-blue-100 flex justify-between items-center">
                    <div>
                      <h4 className="font-medium text-blue-700">Medical Facilities</h4>
                      <p className="text-sm text-gray-600">Locate nearby hospitals and clinics</p>
                    </div>
                    <Button 
                      variant="outline"
                      className="border-blue-500 text-blue-700"
                      onClick={() => navigate('/safety-analysis')}
                    >
                      Locate
                    </Button>
                  </div>
                  
                  <div className="bg-purple-50 p-3 rounded-md border border-purple-100 flex justify-between items-center">
                    <div>
                      <h4 className="font-medium text-[#9b87f5]">Safety Network Alert</h4>
                      <p className="text-sm text-gray-600">Alert your trusted contacts</p>
                    </div>
                    <Button 
                      variant="outline"
                      className="border-[#9b87f5] text-[#9b87f5]"
                      onClick={() => navigate('/settings')}
                    >
                      Alert
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Network Tab */}
          <TabsContent value="network" className="space-y-6">
            <Card className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-[#9b87f5]/20 to-[#20B2AA]/20">
                <div className="flex justify-between items-center">
                  <CardTitle>
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-[#9b87f5]" />
                      My Safety Network
                    </div>
                  </CardTitle>
                  <Button 
                    size="sm"
                    onClick={() => navigate('/settings')}
                  >
                    <PlusCircle className="h-4 w-4 mr-1" />
                    Add Contact
                  </Button>
                </div>
                <CardDescription>People you trust to help in case of emergency</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="py-12 text-center">
                  <Users className="h-16 w-16 mx-auto text-gray-300 mb-3" />
                  <h3 className="text-lg font-medium mb-2">Build Your Safety Network</h3>
                  <p className="text-gray-500 max-w-sm mx-auto mb-4">
                    Add trusted contacts who can receive alerts and assist you during emergencies.
                  </p>
                  <Button
                    onClick={() => navigate('/settings')}
                  >
                    Set Up Network
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  <div className="flex items-center gap-2">
                    <Settings className="h-5 w-5 text-[#9b87f5]" />
                    Network Settings
                  </div>
                </CardTitle>
                <CardDescription>Configure your safety network preferences</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="bg-white p-3 rounded-md border flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">Automatic Check-ins</h4>
                      <p className="text-sm text-gray-600">Schedule regular check-ins with your network</p>
                    </div>
                    <Button 
                      variant="outline"
                      onClick={() => navigate('/settings')}
                    >
                      Configure
                    </Button>
                  </div>
                  
                  <div className="bg-white p-3 rounded-md border flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">Location Sharing</h4>
                      <p className="text-sm text-gray-600">Set location sharing permissions</p>
                    </div>
                    <Button 
                      variant="outline"
                      onClick={() => navigate('/settings')}
                    >
                      Configure
                    </Button>
                  </div>
                  
                  <div className="bg-white p-3 rounded-md border flex justify-between items-center">
                    <div>
                      <h4 className="font-medium">Emergency Protocol</h4>
                      <p className="text-sm text-gray-600">Define actions when emergency is triggered</p>
                    </div>
                    <Button 
                      variant="outline"
                      onClick={() => navigate('/settings')}
                    >
                      Configure
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Navigation */}
      <DashboardNavigation />
    </div>
  );
};

export default Community;
