
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, MessageSquare, Heart, Share, User, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";

// Mock data for thread details
const threadData = {
  1: {
    id: 1,
    title: "Safety tips for solo travel in Barcelona",
    content: "I'm planning a solo trip to Barcelona next month and I've heard mixed things about safety. Would love some advice from people who've been there recently! Particularly concerned about pickpocketing and walking alone at night in touristy areas.",
    poster: "Emma_Travels",
    postedAt: "2 days ago",
    replies: 24,
    views: 385,
    likes: 56,
    verified: true,
    category: "Destination Advice",
    categoryColor: "bg-[#9b87f5]"
  },
  2: {
    id: 2,
    title: "Anyone in Tokyo next week?",
    content: "I'll be in Tokyo from June 10-17 and looking for travel buddies! Would be great to meet up with fellow solo travelers. I'm planning to visit the usual spots (Shibuya, Shinjuku, etc.) but also some off-the-beaten-path places.",
    poster: "JapanExplorer",
    postedAt: "1 day ago",
    replies: 18,
    views: 217,
    likes: 34,
    verified: false,
    category: "Travel Buddies",
    categoryColor: "bg-[#FEF7CD]"
  },
  3: {
    id: 3,
    title: "How to handle harassment in public transportation",
    content: "Had an uncomfortable experience on the metro in Paris yesterday. Would appreciate advice on how to handle harassment on public transportation while traveling solo. What strategies have worked for you?",
    poster: "SafetyFirst",
    postedAt: "3 days ago",
    replies: 42,
    views: 891,
    likes: 112,
    verified: true,
    category: "Safety Tips",
    categoryColor: "bg-[#20B2AA]"
  },
  4: {
    id: 4, 
    title: "Lost passport in Paris - what I learned",
    content: "Last week I lost my passport in Paris and went through the whole process of getting an emergency replacement. Thought I'd share what I learned to help others who might find themselves in the same situation.",
    poster: "ParisAdventurer",
    postedAt: "8 hours ago",
    replies: 37,
    views: 723,
    likes: 89,
    verified: false,
    category: "General Discussion",
    categoryColor: "bg-gray-300"
  },
  5: {
    id: 5,
    title: "Emergency contacts for Southeast Asia",
    content: "I've compiled a list of emergency contacts for various countries in Southeast Asia. Including embassy numbers, local emergency services, and tourist police contacts. Hope this helps fellow travelers!",
    poster: "AsiaExplorer",
    postedAt: "12 hours ago",
    replies: 29,
    views: 542,
    likes: 76,
    verified: true,
    category: "Emergency Help",
    categoryColor: "bg-[#F44336]"
  }
};

// Mock comments data
const commentsData = [
  {
    id: 101,
    threadId: 1,
    author: "WorldTraveler",
    content: "Barcelona is generally safe but be extra careful around Las Ramblas and the metro. I'd recommend avoiding walking alone late at night in El Raval. Keep your phone and wallet in your front pocket!",
    timestamp: "1 day ago",
    likes: 12,
    verified: true,
  },
  {
    id: 102,
    threadId: 1,
    author: "BarcelonaLocal",
    content: "Local here! Most of the city is quite safe for solo travelers. The Gothic Quarter can get a bit sketchy after midnight, but the main areas are well-lit and have people around even late. Feel free to message me for more specific advice!",
    timestamp: "1 day ago",
    likes: 28,
    verified: true,
  },
  {
    id: 103,
    threadId: 1,
    author: "SoloFemTraveler",
    content: "I was in Barcelona last month as a solo female traveler. I felt completely safe in most areas, but I did have my phone nearly snatched once near the beach. Just be aware of your surroundings and you'll be fine!",
    timestamp: "20 hours ago",
    likes: 17,
    verified: false,
  },
  {
    id: 201,
    threadId: 2,
    author: "TokyoFan",
    content: "I'll be in Tokyo during that time! Would love to meet up. I'm particularly interested in visiting some of the less touristy neighborhoods.",
    timestamp: "23 hours ago",
    likes: 5,
    verified: false,
  },
  {
    id: 301,
    threadId: 3,
    author: "SafetyExpert",
    content: "I recommend learning a few key phrases in the local language to call for help. Also, don't be afraid to be loud and draw attention if you're being harassed. Most harassers rely on your silence.",
    timestamp: "2 days ago",
    likes: 43,
    verified: true,
  },
  {
    id: 302,
    threadId: 3,
    author: "TravelDefender",
    content: "I always carry a personal alarm when traveling. It's small but very loud and can be enough to startle someone and give you time to move away.",
    timestamp: "2 days ago",
    likes: 38,
    verified: false,
  },
  {
    id: 401,
    threadId: 4,
    author: "EmbassyWorker",
    content: "Great advice! As someone who works at an embassy, I'd also recommend making digital copies of all your important documents and storing them in the cloud.",
    timestamp: "7 hours ago",
    likes: 27,
    verified: true,
  },
  {
    id: 501,
    threadId: 5,
    author: "SEABackpacker",
    content: "This is so helpful, thank you! I've added these to my travel notes for my trip next month.",
    timestamp: "10 hours ago",
    likes: 14,
    verified: false,
  }
];

const ThreadView = () => {
  const navigate = useNavigate();
  const { threadId } = useParams();
  const [newComment, setNewComment] = useState("");
  const [liked, setLiked] = useState(false);
  
  // Get thread data based on ID from URL
  const thread = threadData[Number(threadId)];
  
  // Filter comments for this thread
  const threadComments = commentsData.filter(comment => comment.threadId === Number(threadId));
  
  // If thread not found
  if (!thread) {
    return (
      <div className="min-h-screen bg-[#F5F5F8] flex items-center justify-center">
        <Card className="w-full max-w-md p-6">
          <CardContent className="text-center">
            <MessageSquare className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h2 className="text-xl font-semibold mb-2">Thread not found</h2>
            <p className="text-gray-500 mb-4">The thread you're looking for doesn't exist or may have been removed.</p>
            <Button onClick={() => navigate('/community')}>
              Back to Community
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handlePostComment = () => {
    if (!newComment.trim()) {
      toast({
        title: "Empty comment",
        description: "Please enter some text for your comment."
      });
      return;
    }
    
    toast({
      title: "Comment posted",
      description: "Your comment has been added to the discussion."
    });
    
    // In a real app, we would push this to the server
    // For now, we'll clear the input and give feedback
    setNewComment("");
  };

  const handleLike = () => {
    setLiked(prev => !prev);
    
    if (!liked) {
      toast({
        title: "Post liked",
        description: "You liked this thread."
      });
    }
  };

  const handleShare = () => {
    // In a real app, this would open a share dialog
    toast({
      title: "Share thread",
      description: "Sharing options will be available soon!"
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F5F8] pb-20">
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
        <h1 className="text-xl font-semibold">Thread View</h1>
        <div className="w-10"></div> {/* Spacer for centering title */}
      </div>

      {/* Thread Content */}
      <div className="container max-w-2xl mx-auto px-4 py-6">
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
          {/* Category indicator */}
          <div className={`h-2 ${thread.categoryColor} w-full`}></div>
          
          {/* Thread header */}
          <div className="p-6">
            <div className="flex justify-between items-start mb-3">
              <Badge variant="outline" className="text-xs">
                {thread.category}
              </Badge>
              <div className="text-xs text-gray-500">{thread.postedAt}</div>
            </div>
            
            <h2 className="text-xl font-semibold mb-3">{thread.title}</h2>
            
            <div className="flex items-center space-x-2 mb-4">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-[#9b87f5] text-white text-xs">
                  {thread.poster.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex items-center">
                <span className="font-medium text-sm">@{thread.poster}</span>
                {thread.verified && (
                  <div className="ml-1 bg-[#E5DEFF] p-1 rounded-full">
                    <Check className="h-3 w-3 text-[#9b87f5]" />
                  </div>
                )}
              </div>
            </div>
            
            <p className="text-gray-700 mb-6">{thread.content}</p>
            
            <div className="flex justify-between items-center">
              <div className="flex space-x-6">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`text-xs gap-2 ${liked ? 'text-pink-500' : 'text-gray-500'}`}
                  onClick={handleLike}
                >
                  <Heart className={`h-4 w-4 ${liked ? 'fill-pink-500 text-pink-500' : ''}`} />
                  <span>{liked ? thread.likes + 1 : thread.likes} likes</span>
                </Button>
                <Button variant="ghost" size="sm" className="text-xs gap-2 text-gray-500">
                  <MessageSquare className="h-4 w-4" />
                  <span>{thread.replies} replies</span>
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-xs gap-2 text-gray-500"
                  onClick={handleShare}
                >
                  <Share className="h-4 w-4" />
                  <span>Share</span>
                </Button>
              </div>
              <div className="text-xs text-gray-500">
                {thread.views} views
              </div>
            </div>
          </div>
        </div>
        
        {/* Comments section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h3 className="font-medium mb-4">Replies ({threadComments.length})</h3>
          <div className="space-y-4 mb-6">
            {threadComments.length > 0 ? (
              threadComments.map(comment => (
                <div key={comment.id} className="pb-4 last:pb-0">
                  <div className="flex items-start space-x-3">
                    <Avatar className="h-8 w-8 mt-0.5">
                      <AvatarFallback className="bg-gray-200 text-gray-600 text-xs">
                        {comment.author.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center mb-1">
                        <span className="font-medium text-sm">{comment.author}</span>
                        {comment.verified && (
                          <div className="ml-1 bg-[#E5DEFF] p-1 rounded-full">
                            <Check className="h-3 w-3 text-[#9b87f5]" />
                          </div>
                        )}
                        <span className="text-xs text-gray-500 ml-2">{comment.timestamp}</span>
                      </div>
                      <p className="text-gray-700 text-sm">{comment.content}</p>
                      <div className="flex items-center mt-2">
                        <Button variant="ghost" size="sm" className="text-xs h-6 p-1 gap-1 text-gray-500">
                          <Heart className="h-3 w-3" />
                          <span>{comment.likes}</span>
                        </Button>
                        <Button variant="ghost" size="sm" className="text-xs h-6 p-1 gap-1 text-gray-500">
                          Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                  {/* Add a separator except for the last comment */}
                  {threadComments.indexOf(comment) < threadComments.length - 1 && (
                    <Separator className="mt-4" />
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-6">
                <MessageSquare className="mx-auto h-8 w-8 text-gray-300 mb-2" />
                <p className="text-gray-500 text-sm">No comments yet. Be the first to reply!</p>
              </div>
            )}
          </div>
          
          {/* Add comment form */}
          <div>
            <Textarea 
              placeholder="Add your reply..." 
              className="mb-3 min-h-[100px]"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <Button 
              className="w-full sm:w-auto"
              onClick={handlePostComment}
            >
              Post Reply
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreadView;
