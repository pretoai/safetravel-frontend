
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Search, Filter, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardContent, CardFooter, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Mock data for categories
const categoriesData = {
  "destination-advice": {
    id: 1, 
    name: "Destination Advice", 
    icon: "Globe", 
    description: "Safety tips for specific destinations", 
    threads: 243, 
    color: "bg-[#9b87f5]",
    textColor: "text-[#9b87f5]"
  },
  "safety-tips": {
    id: 2, 
    name: "Safety Tips", 
    icon: "Shield", 
    description: "General safety advice for travelers", 
    threads: 187, 
    color: "bg-[#20B2AA]",
    textColor: "text-[#20B2AA]"
  },
  "solo-travel": {
    id: 3, 
    name: "Solo Travel", 
    icon: "User", 
    description: "Experiences and advice for solo travelers", 
    threads: 152, 
    color: "bg-[#9b87f5]",
    textColor: "text-[#9b87f5]"
  },
  "emergency-help": {
    id: 4, 
    name: "Emergency Help", 
    icon: "AlertTriangle", 
    description: "Urgent assistance and emergency situations", 
    threads: 67, 
    color: "bg-[#F44336]",
    textColor: "text-[#F44336]",
    urgent: true
  },
  "travel-buddies": {
    id: 5, 
    name: "Travel Buddies", 
    icon: "Users", 
    description: "Find companions for your journeys", 
    threads: 118, 
    color: "bg-[#FEF7CD]",
    textColor: "text-amber-700"
  },
  "general-discussion": {
    id: 6, 
    name: "General Discussion", 
    icon: "MessageSquare", 
    description: "Other travel-related conversations", 
    threads: 201, 
    color: "bg-gray-300",
    textColor: "text-gray-700"
  },
};

// Mock threads data
const threadsData = [
  {
    id: 1,
    title: "Safety tips for solo travel in Barcelona",
    poster: "Emma_Travels",
    replies: 24,
    views: 385,
    lastActivity: "20m ago",
    verified: true,
    category: "destination-advice"
  },
  {
    id: 2,
    title: "Anyone in Tokyo next week?",
    poster: "JapanExplorer",
    replies: 18,
    views: 217,
    lastActivity: "1h ago",
    category: "travel-buddies"
  },
  {
    id: 3,
    title: "How to handle harassment in public transportation",
    poster: "SafetyFirst",
    replies: 42,
    views: 891,
    lastActivity: "4h ago",
    verified: true,
    category: "safety-tips"
  },
  {
    id: 4,
    title: "Lost passport in Paris - what I learned",
    poster: "ParisAdventurer",
    replies: 37,
    views: 723,
    lastActivity: "8h ago",
    category: "general-discussion"
  },
  {
    id: 5,
    title: "Emergency contacts for Southeast Asia",
    poster: "AsiaExplorer",
    replies: 29,
    views: 542,
    lastActivity: "12h ago",
    verified: true,
    category: "emergency-help"
  },
  {
    id: 6,
    title: "Staying safe in Mexico City - recent experiences",
    poster: "MexicoTraveler",
    replies: 15,
    views: 312,
    lastActivity: "1d ago",
    category: "destination-advice"
  },
  {
    id: 7,
    title: "Best apps for solo travelers in Europe",
    poster: "EuropeExplorer",
    replies: 28,
    views: 415,
    lastActivity: "1d ago",
    verified: true,
    category: "solo-travel"
  },
  {
    id: 8,
    title: "Looking for travel companion for Peru trip",
    poster: "AndesAdventurer",
    replies: 12,
    views: 189,
    lastActivity: "2d ago",
    category: "travel-buddies"
  },
  {
    id: 9,
    title: "What to do if your credit card gets stolen",
    poster: "SafetyExpert",
    replies: 31,
    views: 567,
    lastActivity: "2d ago",
    verified: true,
    category: "safety-tips"
  },
  {
    id: 10,
    title: "Bus safety in India - recent updates",
    poster: "IndiaExplorer",
    replies: 22,
    views: 344,
    lastActivity: "3d ago",
    category: "destination-advice"
  }
];

const CategoryView = () => {
  const navigate = useNavigate();
  const { categoryId } = useParams();
  const [searchQuery, setSearchQuery] = useState("");
  
  // Get category data
  const category = categoriesData[categoryId as keyof typeof categoriesData];
  
  if (!category) {
    return (
      <div className="min-h-screen bg-[#F5F5F8] flex items-center justify-center">
        <Card className="w-full max-w-md p-6">
          <CardContent className="text-center">
            <MessageSquare className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Category not found</h2>
            <p className="text-gray-500 mb-4">The category you're looking for doesn't exist or may have been removed.</p>
            <Button onClick={() => navigate('/community')}>
              Back to Community
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
  
  // Filter threads by category and search query
  const filteredThreads = threadsData
    .filter(thread => thread.category === categoryId)
    .filter(thread => 
      searchQuery === "" || 
      thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.poster.toLowerCase().includes(searchQuery.toLowerCase())
    );

  return (
    <div className="min-h-screen bg-[#F5F5F8]">
      {/* Header */}
      <div className={`py-4 px-5 flex justify-between items-center shadow-sm sticky top-0 z-10 ${category.color} bg-opacity-20`}>
        <Button 
          variant="ghost"
          size="icon"
          onClick={() => navigate(-1)}
          className="mr-2"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className={`text-xl font-semibold ${category.textColor}`}>{category.name}</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/create-post')}
        >
          <Filter className="h-5 w-5" />
        </Button>
      </div>

      {/* Main Content */}
      <div className="container max-w-2xl mx-auto px-4 py-6">
        {/* Category Info */}
        <Card className={`mb-6 border-l-4 ${category.color}`}>
          <CardContent className="p-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className={`font-semibold ${category.textColor}`}>{category.name}</h2>
                <p className="text-gray-600 text-sm">{category.description}</p>
              </div>
              <Badge variant="outline">{category.threads} threads</Badge>
            </div>
          </CardContent>
        </Card>
        
        {/* Search Bar */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <Input 
            placeholder={`Search in ${category.name}...`}
            className="pl-10 bg-white"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        {/* Threads List */}
        <div className="space-y-3 pb-24">
          {filteredThreads.length > 0 ? (
            filteredThreads.map(thread => (
              <Card 
                key={thread.id} 
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => navigate(`/thread/${thread.id}`)}
              >
                <div className="flex">
                  <div className={`w-2 h-full self-stretch flex-shrink-0 ${categoriesData[thread.category as keyof typeof categoriesData].color}`} />
                  <div className="flex-1">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between">
                        <div className="flex gap-2 items-center">
                          <Badge variant="outline" className="text-xs">
                            {categoriesData[thread.category as keyof typeof categoriesData].name}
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
          
          {filteredThreads.length > 0 && (
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => navigate('/community')}
            >
              Load More
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryView;
