
import React, { useState } from "react";
import { User, UserPlus, Share2, MessageSquare, Bell, X, Check, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Types
interface Collaborator {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  status: "active" | "invited" | "owner";
  role: "editor" | "viewer" | "safety buddy";
}

interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  text: string;
  timestamp: string;
  parentId?: string;
  reactions?: {
    type: string;
    count: number;
    reacted: boolean;
  }[];
}

const CollaborativeFeatures: React.FC = () => {
  const [activeTab, setActiveTab] = useState("collaborators");
  const [collaborators, setCollaborators] = useState<Collaborator[]>([
    {
      id: "1",
      name: "You",
      email: "you@example.com",
      avatar: "",
      status: "owner",
      role: "editor",
    },
  ]);
  const [comments, setComments] = useState<Comment[]>([
    {
      id: "1",
      userId: "2",
      userName: "Emma Wilson",
      userAvatar: "",
      text: "I think we should consider adding more time for transit between activities on day 2.",
      timestamp: "2025-05-13T15:30:00",
      reactions: [
        { type: "👍", count: 2, reacted: true },
        { type: "❤️", count: 1, reacted: false },
      ],
    },
  ]);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<"editor" | "viewer" | "safety buddy">("editor");
  const [commentText, setCommentText] = useState("");
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [realtimeAlerts, setRealtimeAlerts] = useState<{id: string, text: string, type: string}[]>([
    {
      id: "alert-1",
      text: "Emma suggested a safer route for Day 2",
      type: "suggestion"
    },
    {
      id: "alert-2", 
      text: "John approved your safety checkpoints",
      type: "approval"
    }
  ]);

  // Handler for inviting a new collaborator
  const handleInviteCollaborator = () => {
    if (!inviteEmail.trim()) return;

    // Email validation
    if (!/^\S+@\S+\.\S+$/.test(inviteEmail)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address",
        variant: "destructive",
      });
      return;
    }

    // Check if already invited
    if (collaborators.some((c) => c.email === inviteEmail)) {
      toast({
        title: "Already invited",
        description: `${inviteEmail} has already been invited`,
        variant: "destructive",
      });
      return;
    }

    // Add new collaborator
    const newCollaborator: Collaborator = {
      id: String(Date.now()),
      name: inviteEmail.split("@")[0], // Just use the first part of email as name
      email: inviteEmail,
      status: "invited",
      role: inviteRole,
    };

    setCollaborators([...collaborators, newCollaborator]);
    setInviteEmail("");

    toast({
      title: "Invitation sent",
      description: `${inviteEmail} has been invited as a ${inviteRole}`,
    });
  };

  // Handler for removing a collaborator
  const handleRemoveCollaborator = (id: string) => {
    setCollaborators(collaborators.filter((c) => c.id !== id));

    toast({
      title: "Collaborator removed",
      description: "The collaborator has been removed from this trip",
    });
  };

  // Handler for adding a comment
  const handleAddComment = () => {
    if (!commentText.trim()) return;

    const newComment: Comment = {
      id: String(Date.now()),
      userId: "1", // Current user
      userName: "You",
      text: commentText,
      timestamp: new Date().toISOString(),
      reactions: [],
    };

    setComments([...comments, newComment]);
    setCommentText("");

    toast({
      title: "Comment added",
      description: "Your feedback has been added to the trip",
    });
  };

  // Handler for reacting to a comment
  const handleReaction = (commentId: string, reactionType: string) => {
    const updatedComments = comments.map((comment) => {
      if (comment.id === commentId) {
        const existingReaction = comment.reactions?.find((r) => r.type === reactionType);
        
        if (existingReaction) {
          // Toggle reaction state
          return {
            ...comment,
            reactions: comment.reactions?.map((r) => 
              r.type === reactionType 
                ? { ...r, count: r.reacted ? r.count - 1 : r.count + 1, reacted: !r.reacted } 
                : r
            ),
          };
        } else {
          // Add new reaction
          return {
            ...comment,
            reactions: [...(comment.reactions || []), { type: reactionType, count: 1, reacted: true }],
          };
        }
      }
      return comment;
    });

    setComments(updatedComments);
  };

  // Function to get initials from name
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  // Handler for dismissing alerts
  const dismissAlert = (alertId: string) => {
    setRealtimeAlerts(realtimeAlerts.filter(alert => alert.id !== alertId));
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-lg font-semibold mb-2">Collaborative Planning</h2>
        <div className="flex flex-wrap gap-2">
          <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex items-center gap-2">
                <Share2 className="h-4 w-4" />
                Share Trip
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Share Trip</DialogTitle>
                <DialogDescription>
                  Invite others to view or edit your trip itinerary
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 py-4">
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Email address"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="flex-1"
                  />
                  <select 
                    className="border rounded p-2 text-sm bg-white"
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as "editor" | "viewer" | "safety buddy")}
                  >
                    <option value="editor">Editor</option>
                    <option value="viewer">Viewer</option>
                    <option value="safety buddy">Safety Buddy</option>
                  </select>
                  <Button onClick={handleInviteCollaborator}>
                    <UserPlus className="h-4 w-4" />
                  </Button>
                </div>

                <div className="border rounded-md p-2 max-h-60 overflow-y-auto">
                  <h3 className="text-sm font-medium mb-2">People with access</h3>
                  {collaborators.map((collaborator) => (
                    <div key={collaborator.id} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          {collaborator.avatar ? (
                            <AvatarImage src={collaborator.avatar} />
                          ) : (
                            <AvatarFallback>
                              {getInitials(collaborator.name)}
                            </AvatarFallback>
                          )}
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{collaborator.name}</p>
                          <p className="text-xs text-gray-500">{collaborator.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={collaborator.role === "safety buddy" ? "secondary" : "outline"}>
                          {collaborator.status === "owner" ? "Owner" : collaborator.role}
                        </Badge>
                        {collaborator.status !== "owner" && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => handleRemoveCollaborator(collaborator.id)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Button variant="outline" className="flex items-center gap-2">
            <Bell className="h-4 w-4" />
            Safety Alerts
            {realtimeAlerts.length > 0 && (
              <Badge variant="destructive" className="ml-1 h-5 w-5 p-0 flex items-center justify-center">
                {realtimeAlerts.length}
              </Badge>
            )}
          </Button>
          
          <Button variant="outline" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Safety Buddy
          </Button>
        </div>
      </div>

      {/* Realtime Alerts Section */}
      {realtimeAlerts.length > 0 && (
        <div className="mb-4 space-y-2">
          {realtimeAlerts.map(alert => (
            <div 
              key={alert.id} 
              className={`p-3 rounded-md flex justify-between items-center ${
                alert.type === 'suggestion' ? 'bg-blue-50 border border-blue-200' : 
                alert.type === 'approval' ? 'bg-green-50 border border-green-200' : 
                'bg-amber-50 border border-amber-200'
              }`}
            >
              <div className="flex items-center gap-2">
                {alert.type === 'suggestion' ? (
                  <MessageSquare className="h-4 w-4 text-blue-500" />
                ) : alert.type === 'approval' ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Bell className="h-4 w-4 text-amber-500" />
                )}
                <span className="text-sm">{alert.text}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => dismissAlert(alert.id)}>
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="collaborators">
            <User className="h-4 w-4 mr-2" />
            Collaborators
          </TabsTrigger>
          <TabsTrigger value="feedback">
            <MessageSquare className="h-4 w-4 mr-2" />
            Feedback
          </TabsTrigger>
        </TabsList>

        <TabsContent value="collaborators" className="mt-4">
          <Card>
            <CardContent className="pt-6">
              <h3 className="text-sm font-medium mb-3">Trip Collaborators</h3>
              
              <div className="space-y-3">
                {collaborators.map((collaborator) => (
                  <div key={collaborator.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        {collaborator.avatar ? (
                          <AvatarImage src={collaborator.avatar} />
                        ) : (
                          <AvatarFallback>
                            {getInitials(collaborator.name)}
                          </AvatarFallback>
                        )}
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">
                          {collaborator.name}
                          {collaborator.status === "owner" && (
                            <span className="text-xs text-gray-500 ml-1">(you)</span>
                          )}
                        </p>
                        <p className="text-xs text-gray-500">{collaborator.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={
                        collaborator.role === "safety buddy" 
                          ? "secondary" 
                          : collaborator.status === "invited" 
                            ? "outline" 
                            : "default"
                      }>
                        {collaborator.status === "invited" 
                          ? "Invitation sent" 
                          : collaborator.role === "safety buddy" 
                            ? "Safety Buddy" 
                            : collaborator.role}
                      </Badge>
                      {collaborator.status !== "owner" && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          onClick={() => handleRemoveCollaborator(collaborator.id)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-4">
                <h3 className="text-sm font-medium mb-2">Invite Collaborators</h3>
                <div className="flex gap-2">
                  <Input
                    placeholder="Email address"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    className="flex-1"
                  />
                  <select
                    className="border rounded p-2 text-sm bg-white"
                    value={inviteRole}
                    onChange={(e) => setInviteRole(e.target.value as "editor" | "viewer" | "safety buddy")}
                  >
                    <option value="editor">Editor</option>
                    <option value="viewer">Viewer</option>
                    <option value="safety buddy">Safety Buddy</option>
                  </select>
                  <Button onClick={handleInviteCollaborator}>
                    Invite
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Safety Buddies can monitor your trip and receive safety alerts.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="mt-4">
          <Card>
            <CardContent className="pt-6">
              <div className="mb-4">
                <h3 className="text-sm font-medium mb-2">Add Feedback</h3>
                <Textarea
                  placeholder="Share your thoughts or suggestions about the trip..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  rows={3}
                />
                <div className="flex justify-end mt-2">
                  <Button onClick={handleAddComment}>
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Comment
                  </Button>
                </div>
              </div>

              <div className="space-y-4 mt-6">
                <h3 className="text-sm font-medium">Trip Comments</h3>
                
                {comments.length > 0 ? (
                  <div className="space-y-4">
                    {comments.map((comment) => (
                      <div key={comment.id} className="bg-gray-50 rounded-md p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Avatar className="h-6 w-6">
                            {comment.userAvatar ? (
                              <AvatarImage src={comment.userAvatar} />
                            ) : (
                              <AvatarFallback>
                                {getInitials(comment.userName)}
                              </AvatarFallback>
                            )}
                          </Avatar>
                          <span className="text-sm font-medium">{comment.userName}</span>
                          <span className="text-xs text-gray-500">
                            {new Date(comment.timestamp).toLocaleString(undefined, {
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                        </div>
                        
                        <p className="text-sm mb-3">{comment.text}</p>
                        
                        <div className="flex gap-2">
                          {/* Reaction buttons */}
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-7 px-2"
                            onClick={() => handleReaction(comment.id, '👍')}
                          >
                            👍 {comment.reactions?.find(r => r.type === '👍')?.count || 0}
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="h-7 px-2"
                            onClick={() => handleReaction(comment.id, '❤️')}
                          >
                            ❤️ {comment.reactions?.find(r => r.type === '❤️')?.count || 0}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">No comments yet. Be the first to share feedback!</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CollaborativeFeatures;
