
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  UserPlus,
  Users,
  MessageSquare,
  Bell,
  Lock,
  CheckCircle,
  Clock
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

const TripCollaboration = () => {
  const [email, setEmail] = useState("");
  const [collaborators, setCollaborators] = useState([
    { id: 1, name: "Sarah Johnson", email: "sarah@example.com", avatar: "SJ", status: "active" },
  ]);

  const handleInvite = () => {
    if (!email.trim() || !email.includes('@')) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }
    
    // Check if email already exists
    if (collaborators.some(c => c.email === email)) {
      toast({
        title: "Duplicate invitation",
        description: "This person has already been invited.",
        variant: "destructive",
      });
      return;
    }
    
    // Add new collaborator
    setCollaborators([
      ...collaborators,
      {
        id: Date.now(),
        name: email.split('@')[0], // Use part of email as name
        email: email,
        avatar: email[0].toUpperCase() + email[1].toUpperCase(),
        status: "pending"
      }
    ]);
    
    setEmail("");
    
    toast({
      title: "Invitation sent",
      description: `An invitation has been sent to ${email}.`,
    });
  };
  
  const removeCollaborator = (id: number) => {
    setCollaborators(collaborators.filter(c => c.id !== id));
    
    toast({
      title: "Collaborator removed",
      description: "This person has been removed from your trip.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-lg font-medium">Trip Collaborators</h3>
        <p className="text-sm text-gray-500">
          Invite friends or family to plan this trip together. Collaborators can add destinations,
          edit the itinerary, and leave comments.
        </p>
      </div>
      
      <div className="flex items-center gap-2">
        <Input
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1"
        />
        <Button onClick={handleInvite}>
          <UserPlus className="h-4 w-4 mr-2" />
          Invite
        </Button>
      </div>
      
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-gray-500 flex items-center">
          <Users className="h-4 w-4 mr-1" />
          {collaborators.length} Collaborators
        </h4>
        
        {collaborators.map((person) => (
          <div key={person.id} className="flex items-center justify-between p-3 bg-white rounded-md border shadow-sm">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${person.name}`} />
                <AvatarFallback>{person.avatar}</AvatarFallback>
              </Avatar>
              
              <div>
                <div className="font-medium">{person.name}</div>
                <div className="text-xs text-gray-500">{person.email}</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {person.status === "pending" ? (
                <Badge variant="outline" className="flex items-center text-amber-500 border-amber-200 bg-amber-50 gap-1">
                  <Clock className="h-3 w-3" />
                  Pending
                </Badge>
              ) : (
                <Badge variant="outline" className="flex items-center text-green-500 border-green-200 bg-green-50 gap-1">
                  <CheckCircle className="h-3 w-3" />
                  Active
                </Badge>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0 text-gray-500"
                onClick={() => removeCollaborator(person.id)}
              >
                <span className="sr-only">Remove</span>
                <span className="text-xs">×</span>
              </Button>
            </div>
          </div>
        ))}
        
        {collaborators.length === 0 && (
          <div className="text-center py-6 text-gray-500">
            No collaborators yet. Invite someone to plan together.
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 border rounded-md bg-gradient-to-r from-blue-50 to-blue-100">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="h-5 w-5 text-blue-500" />
            <h4 className="font-medium">Real-time Chat</h4>
          </div>
          <p className="text-sm text-gray-600">
            Discuss travel plans with your collaborators in real-time.
          </p>
          <Button variant="link" className="p-0 h-auto mt-2 text-blue-600" onClick={() => 
            toast({
              title: "Chat starting soon",
              description: "This feature will be available once you have active collaborators.",
            })
          }>
            Start chatting
          </Button>
        </div>
        
        <div className="p-4 border rounded-md bg-gradient-to-r from-purple-50 to-purple-100">
          <div className="flex items-center gap-2 mb-2">
            <Lock className="h-5 w-5 text-purple-500" />
            <h4 className="font-medium">Privacy Controls</h4>
          </div>
          <p className="text-sm text-gray-600">
            Control what trip information collaborators can see and edit.
          </p>
          <Button variant="link" className="p-0 h-auto mt-2 text-purple-600" onClick={() => 
            toast({
              title: "Privacy settings",
              description: "Configure who can edit various parts of your trip.",
            })
          }>
            Manage permissions
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TripCollaboration;
