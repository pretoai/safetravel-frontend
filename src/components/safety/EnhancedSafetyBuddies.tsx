
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  UserPlus,
  UserRound,
  Shield,
  Bell,
  MapPin,
  Clock,
  CheckCircle,
  Calendar,
  Smartphone,
  ArrowRight
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface SafetyBuddy {
  id: number;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  relationship: string;
  status: "active" | "pending";
  checkInFrequency?: string;
}

const EnhancedSafetyBuddies = () => {
  const [buddies, setBuddies] = useState<SafetyBuddy[]>([
    {
      id: 1,
      name: "Emma Wilson",
      phone: "(555) 123-4567",
      email: "emma@example.com",
      avatar: "EW",
      relationship: "Sister",
      status: "active",
      checkInFrequency: "Daily"
    }
  ]);
  
  const [autoCheckIns, setAutoCheckIns] = useState(true);
  const [locationSharing, setLocationSharing] = useState(true);
  const [shareItinerary, setShareItinerary] = useState(true);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [relationship, setRelationship] = useState("");
  
  const handleAddBuddy = () => {
    // Basic validation
    if (!name.trim() || !phone.trim() || !email.trim()) {
      toast({
        title: "Missing information",
        description: "Please fill out all required fields.",
        variant: "destructive",
      });
      return;
    }
    
    const newBuddy = {
      id: Date.now(),
      name,
      phone,
      email,
      avatar: name.split(' ').map(n => n[0]).join('').toUpperCase(),
      relationship,
      status: "pending" as const
    };
    
    setBuddies([...buddies, newBuddy]);
    
    // Reset form
    setName("");
    setPhone("");
    setEmail("");
    setRelationship("");
    
    toast({
      title: "Safety buddy added",
      description: `${name} has been added as a safety buddy.`,
    });
  };
  
  const removeBuddy = (id: number) => {
    setBuddies(buddies.filter(b => b.id !== id));
    
    toast({
      title: "Safety buddy removed",
      description: "This person has been removed from your safety network.",
    });
  };
  
  const sendCheckIn = () => {
    toast({
      title: "Check-in sent",
      description: "Your safety buddies have been notified that you're safe.",
    });
  };
  
  const updateBuddyStatus = (id: number) => {
    setBuddies(
      buddies.map(buddy => 
        buddy.id === id 
          ? { ...buddy, status: buddy.status === "pending" ? "active" : "pending" } 
          : buddy
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Safety Check-in Section */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Safety Check-ins
          </CardTitle>
          <CardDescription>
            Let your safety buddies know you're ok during your trip
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Check-in Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-gradient-to-r from-green-50 to-teal-50 rounded-md">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-medium flex items-center gap-1">
                  <Clock className="h-4 w-4 text-green-600" />
                  <span>Next Check-in</span>
                </h4>
                <Badge variant="outline" className="bg-white">
                  In 6 hours
                </Badge>
              </div>
              <div className="text-sm text-gray-600 mb-4">
                Your buddies will be automatically notified if you miss a check-in.
              </div>
              <Button onClick={sendCheckIn} className="w-full">
                Send Check-in Now
              </Button>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <div className="flex flex-col">
                  <Label htmlFor="auto-checkins">Automatic Check-ins</Label>
                  <span className="text-xs text-gray-500">Send check-ins based on schedule</span>
                </div>
                <Switch 
                  id="auto-checkins" 
                  checked={autoCheckIns}
                  onCheckedChange={setAutoCheckIns}
                />
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div className="flex flex-col">
                  <Label htmlFor="location-sharing">Location Sharing</Label>
                  <span className="text-xs text-gray-500">Share your live location with buddies</span>
                </div>
                <Switch 
                  id="location-sharing" 
                  checked={locationSharing}
                  onCheckedChange={setLocationSharing} 
                />
              </div>
              
              <div className="flex items-center justify-between py-2">
                <div className="flex flex-col">
                  <Label htmlFor="share-itinerary">Share Itinerary</Label>
                  <span className="text-xs text-gray-500">Let buddies see your travel plans</span>
                </div>
                <Switch 
                  id="share-itinerary" 
                  checked={shareItinerary}
                  onCheckedChange={setShareItinerary} 
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Add Safety Buddy Form */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-primary" />
            Add Safety Buddy
          </CardTitle>
          <CardDescription>
            Add trusted friends or family members to your safety network
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label htmlFor="buddy-name" className="mb-1 block">Name</Label>
              <Input
                id="buddy-name"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="buddy-relationship" className="mb-1 block">Relationship</Label>
              <Input
                id="buddy-relationship"
                placeholder="e.g. Friend, Parent, Partner"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="buddy-phone" className="mb-1 block">Phone Number</Label>
              <Input
                id="buddy-phone"
                placeholder="Phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="buddy-email" className="mb-1 block">Email Address</Label>
              <Input
                id="buddy-email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
              />
            </div>
          </div>
          <Button onClick={handleAddBuddy} className="w-full">
            Add Safety Buddy
          </Button>
        </CardContent>
      </Card>
      
      {/* Safety Buddy List */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <UserRound className="h-5 w-5 text-primary" />
          <span>Your Safety Buddies</span>
          <Badge variant="secondary" className="ml-2">{buddies.length}</Badge>
        </h3>
        
        {buddies.length > 0 ? (
          <div className="space-y-4">
            {buddies.map((buddy) => (
              <div key={buddy.id} className="flex items-center justify-between p-4 bg-white rounded-md border shadow-sm">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${buddy.name}`} />
                    <AvatarFallback>{buddy.avatar}</AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <div className="font-medium">{buddy.name}</div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <span>{buddy.relationship}</span>
                      <span className="text-gray-300">•</span>
                      <Smartphone className="h-3 w-3" />
                      <span>{buddy.phone}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Badge
                    variant="outline"
                    className={`flex items-center gap-1 ${
                      buddy.status === "active"
                        ? "text-green-500 border-green-200 bg-green-50"
                        : "text-amber-500 border-amber-200 bg-amber-50"
                    }`}
                    onClick={() => updateBuddyStatus(buddy.id)}
                  >
                    {buddy.status === "active" ? (
                      <>
                        <CheckCircle className="h-3 w-3" />
                        Active
                      </>
                    ) : (
                      <>
                        <Clock className="h-3 w-3" />
                        Pending
                      </>
                    )}
                  </Badge>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 text-gray-500"
                    onClick={() => removeBuddy(buddy.id)}
                  >
                    <span className="sr-only">Remove</span>
                    <span className="text-xs">×</span>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500 border rounded-md">
            You haven't added any safety buddies yet.
          </div>
        )}
      </div>
      
      {/* Emergency Contacts Card */}
      <Card className="bg-gradient-to-r from-red-50 to-amber-50">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Emergency Resources</CardTitle>
          <CardDescription>
            Quick access to emergency services and local help
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-white rounded-md border">
              <div className="font-medium">Emergency Number</div>
              <Button variant="secondary" size="sm">Call 911</Button>
            </div>
            <div className="flex justify-between items-center p-3 bg-white rounded-md border">
              <div className="font-medium">Embassy Contact</div>
              <Button variant="secondary" size="sm">View Details</Button>
            </div>
            <div className="flex justify-between items-center p-3 bg-white rounded-md border">
              <div className="font-medium">Medical Assistance</div>
              <Button variant="secondary" size="sm">Find Nearby</Button>
            </div>
          </div>
          <Button variant="link" className="mt-2 w-full">
            View All Emergency Resources
            <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default EnhancedSafetyBuddies;
