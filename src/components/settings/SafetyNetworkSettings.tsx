
import React, { useState } from "react";
import { 
  Card, 
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Users, 
  UserPlus, 
  Bell, 
  MapPin, 
  Info, 
  CheckCircle, 
  User,
  Shield,
  MessageSquare
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { ChartContainer } from "@/components/ui/chart";

// Define the Contact type
type Contact = {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email: string;
  status: "verified" | "pending" | "unverified";
  permissions: {
    location: boolean;
    emergencyAlerts: boolean;
    checkIns: boolean;
    travelUpdates: boolean;
  }
};

const SafetyNetworkSettings = () => {
  const { toast } = useToast();
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: "1",
      name: "Emily Johnson",
      relationship: "Sister",
      phone: "+1 (555) 123-4567",
      email: "emily.j@example.com",
      status: "verified",
      permissions: {
        location: true,
        emergencyAlerts: true,
        checkIns: true,
        travelUpdates: false
      }
    },
    {
      id: "2",
      name: "Michael Smith",
      relationship: "Friend",
      phone: "+1 (555) 987-6543",
      email: "msmith@example.com",
      status: "pending",
      permissions: {
        location: false,
        emergencyAlerts: true,
        checkIns: true,
        travelUpdates: true
      }
    }
  ]);

  const [newContact, setNewContact] = useState<Omit<Contact, "id" | "status">>({
    name: "",
    relationship: "",
    phone: "",
    email: "",
    permissions: {
      location: true,
      emergencyAlerts: true,
      checkIns: true,
      travelUpdates: false
    }
  });

  const [checkInFrequency, setCheckInFrequency] = useState("daily");
  const [autoCheckIn, setAutoCheckIn] = useState(true);
  const [shareLocationOnEmergency, setShareLocationOnEmergency] = useState(true);
  
  const handleAddContact = () => {
    const newId = `${contacts.length + 1}`;
    setContacts([
      ...contacts,
      {
        ...newContact,
        id: newId,
        status: "unverified"
      }
    ]);
    
    toast({
      title: "Contact Added",
      description: `${newContact.name} has been added to your safety network. They will need to verify their account.`
    });
    
    // Reset form
    setNewContact({
      name: "",
      relationship: "",
      phone: "",
      email: "",
      permissions: {
        location: true,
        emergencyAlerts: true,
        checkIns: true,
        travelUpdates: false
      }
    });
  };

  const handleRemoveContact = (id: string) => {
    setContacts(contacts.filter(contact => contact.id !== id));
    
    toast({
      title: "Contact Removed",
      description: "Contact has been removed from your safety network."
    });
  };

  const handleTogglePermission = (contactId: string, permission: keyof Contact["permissions"]) => {
    setContacts(contacts.map(contact => {
      if (contact.id === contactId) {
        return {
          ...contact,
          permissions: {
            ...contact.permissions,
            [permission]: !contact.permissions[permission]
          }
        };
      }
      return contact;
    }));
  };

  const handleSendVerification = (id: string) => {
    toast({
      title: "Verification Sent",
      description: "A verification message has been sent to your contact."
    });
  };

  return (
    <div className="space-y-6">
      {/* Introduction Card */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-[#9b87f5]" />
            Safety Network
          </CardTitle>
          <CardDescription>
            Designate trusted contacts who can help keep you safe during your travels
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
            <h4 className="text-sm font-medium text-purple-800 mb-2">How Safety Network Works</h4>
            <p className="text-sm text-purple-700 mb-3">
              Your trusted contacts will be able to:
            </p>
            <ul className="space-y-2 text-sm text-purple-700">
              <li className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-purple-600" />
                <span>Receive automated check-ins based on your schedule</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-purple-600" />
                <span>Access your location during emergencies (if permitted)</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-purple-600" />
                <span>View your selected safety information</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="h-4 w-4 mr-2 mt-0.5 text-purple-600" />
                <span>Be notified if you trigger an SOS alert</span>
              </li>
            </ul>
          </div>
          
          <Button 
            variant="outline"
            className="w-full"
            onClick={() => {
              toast({
                title: "Safety Network Guide",
                description: "Our detailed guide on setting up your safety network has opened in a new tab."
              });
            }}
          >
            <Info className="h-4 w-4 mr-2" />
            View Complete Safety Network Guide
          </Button>
        </CardContent>
      </Card>

      {/* Network Configuration */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[#9b87f5]" />
            Network Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label htmlFor="autoCheckIn" className="font-medium">Automated Check-ins</Label>
                <p className="text-sm text-gray-500">Send periodic status updates to your contacts</p>
              </div>
              <Switch
                id="autoCheckIn"
                checked={autoCheckIn}
                onCheckedChange={setAutoCheckIn}
              />
            </div>

            {autoCheckIn && (
              <div className="ml-0 space-y-3">
                <div className="space-y-1">
                  <Label htmlFor="checkInFrequency">Check-in Frequency</Label>
                  <Select
                    value={checkInFrequency}
                    onValueChange={setCheckInFrequency}
                  >
                    <SelectTrigger id="checkInFrequency" className="w-full">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">Every hour</SelectItem>
                      <SelectItem value="daily">Once daily</SelectItem>
                      <SelectItem value="bidaily">Twice daily</SelectItem>
                      <SelectItem value="custom">Custom schedule</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="bg-teal-50 border border-teal-200 rounded-lg p-3">
                  <p className="text-sm text-teal-700">
                    <Info className="h-4 w-4 inline-block mr-1" />
                    Your contacts will be notified if you miss a scheduled check-in
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <div>
                <Label htmlFor="shareLocationEmergency" className="font-medium">Share Location During Emergency</Label>
                <p className="text-sm text-gray-500">Allow contacts to see your location if SOS is triggered</p>
              </div>
              <Switch
                id="shareLocationEmergency"
                checked={shareLocationOnEmergency}
                onCheckedChange={setShareLocationOnEmergency}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Safety Network Visualization */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle>Your Safety Circle</CardTitle>
          <CardDescription>
            Your trusted network of {contacts.filter(c => c.status === 'verified').length} verified contacts
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Using ChartContainer to fix the error with useChart */}
          <ChartContainer config={{}} className="h-[200px] flex items-center justify-center">
            <div className="text-center p-4">
              <div className="relative inline-block">
                <div className="h-16 w-16 rounded-full bg-purple-100 border-2 border-[#9b87f5] flex items-center justify-center mx-auto">
                  <User className="h-8 w-8 text-[#9b87f5]" />
                </div>
                <div className="absolute -top-1 -right-1 h-5 w-5 bg-green-500 rounded-full border-2 border-white" />
              </div>
              <p className="mt-2 font-medium">You</p>
              
              <div className="flex flex-wrap justify-center gap-6 mt-6">
                {contacts.map((contact, index) => (
                  <div key={contact.id} className="text-center">
                    <div className="relative inline-block">
                      <div className={`h-12 w-12 rounded-full ${
                        contact.status === 'verified' ? 'bg-green-100 border-green-500' : 
                        contact.status === 'pending' ? 'bg-yellow-100 border-yellow-500' : 
                        'bg-gray-100 border-gray-400'
                      } border-2 flex items-center justify-center`}>
                        <span className="font-bold text-lg">
                          {contact.name.charAt(0)}
                        </span>
                      </div>
                      {contact.status === 'verified' && (
                        <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white" />
                      )}
                    </div>
                    <p className="mt-1 text-xs font-medium">{contact.name.split(' ')[0]}</p>
                    <p className="text-[10px] text-gray-500">{contact.relationship}</p>
                  </div>
                ))}
                
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" className="h-12 w-12 rounded-full">
                      <UserPlus className="h-6 w-6 text-gray-500" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Add New Contact</DialogTitle>
                      <DialogDescription>
                        Add someone you trust to your safety network.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input 
                          id="name" 
                          placeholder="Jane Smith" 
                          value={newContact.name}
                          onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="relationship">Relationship</Label>
                        <Input 
                          id="relationship" 
                          placeholder="Friend, Family, etc." 
                          value={newContact.relationship}
                          onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input 
                          id="phone" 
                          placeholder="+1 (555) 123-4567" 
                          value={newContact.phone}
                          onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          placeholder="jane@example.com" 
                          value={newContact.email}
                          onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button variant="outline">Cancel</Button>
                      </DialogClose>
                      <Button onClick={handleAddContact}>Add Contact</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </ChartContainer>
        </CardContent>
      </Card>

      {/* Trusted Contacts Management */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-[#9b87f5]" />
            Trusted Contacts
          </CardTitle>
          <CardDescription>
            Manage the people who can assist you in case of emergency
          </CardDescription>
        </CardHeader>
        <CardContent>
          {contacts.length > 0 ? (
            <div className="space-y-4">
              {contacts.map((contact) => (
                <div 
                  key={contact.id} 
                  className="border rounded-lg p-4 space-y-3"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center text-lg font-bold ${
                        contact.status === 'verified' ? 'bg-green-100' : 
                        contact.status === 'pending' ? 'bg-yellow-100' : 
                        'bg-gray-100'
                      }`}>
                        {contact.name.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-medium">{contact.name}</h3>
                        <p className="text-xs text-gray-500">{contact.relationship} • {contact.email}</p>
                      </div>
                    </div>
                    <div>
                      <Badge 
                        variant="outline" 
                        className={`
                          ${contact.status === 'verified' ? 'bg-green-50 text-green-700 border-green-200' : 
                          contact.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 
                          'bg-gray-50 text-gray-700 border-gray-200'}
                        `}
                      >
                        {contact.status === 'verified' ? 'Verified' : 
                         contact.status === 'pending' ? 'Pending' : 
                         'Unverified'}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={contact.permissions.checkIns}
                        onCheckedChange={() => handleTogglePermission(contact.id, "checkIns")}
                        id={`check-ins-${contact.id}`}
                      />
                      <Label htmlFor={`check-ins-${contact.id}`} className="cursor-pointer">
                        <Bell className="h-4 w-4 inline-block mr-1" />
                        Receive Check-ins
                      </Label>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={contact.permissions.location}
                        onCheckedChange={() => handleTogglePermission(contact.id, "location")}
                        id={`location-${contact.id}`}
                      />
                      <Label htmlFor={`location-${contact.id}`} className="cursor-pointer">
                        <MapPin className="h-4 w-4 inline-block mr-1" />
                        Access Location
                      </Label>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={contact.permissions.emergencyAlerts}
                        onCheckedChange={() => handleTogglePermission(contact.id, "emergencyAlerts")}
                        id={`emergency-${contact.id}`}
                      />
                      <Label htmlFor={`emergency-${contact.id}`} className="cursor-pointer">
                        <Shield className="h-4 w-4 inline-block mr-1" />
                        Emergency Alerts
                      </Label>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Switch 
                        checked={contact.permissions.travelUpdates}
                        onCheckedChange={() => handleTogglePermission(contact.id, "travelUpdates")}
                        id={`updates-${contact.id}`}
                      />
                      <Label htmlFor={`updates-${contact.id}`} className="cursor-pointer">
                        <MessageSquare className="h-4 w-4 inline-block mr-1" />
                        Travel Updates
                      </Label>
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-2 pt-2">
                    {contact.status !== 'verified' && (
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleSendVerification(contact.id)}
                      >
                        Send Verification
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="text-red-600 border-red-200 hover:bg-red-50"
                      onClick={() => handleRemoveContact(contact.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6">
              <Users className="h-10 w-10 mx-auto text-gray-400 mb-3" />
              <h3 className="text-gray-500 font-medium mb-2">No contacts added yet</h3>
              <p className="text-gray-400 text-sm mb-4">Add trusted contacts to build your safety network</p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add First Contact
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Contact</DialogTitle>
                    <DialogDescription>
                      Add someone you trust to your safety network.
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        placeholder="Jane Smith" 
                        value={newContact.name}
                        onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="relationship">Relationship</Label>
                      <Input 
                        id="relationship" 
                        placeholder="Friend, Family, etc." 
                        value={newContact.relationship}
                        onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        placeholder="+1 (555) 123-4567" 
                        value={newContact.phone}
                        onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="jane@example.com" 
                        value={newContact.email}
                        onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleAddContact}>Add Contact</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          )}
          
          {contacts.length > 0 && (
            <div className="mt-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="w-full">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add New Contact
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Contact</DialogTitle>
                    <DialogDescription>
                      Add someone you trust to your safety network.
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        placeholder="Jane Smith" 
                        value={newContact.name}
                        onChange={(e) => setNewContact({...newContact, name: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="relationship">Relationship</Label>
                      <Input 
                        id="relationship" 
                        placeholder="Friend, Family, etc." 
                        value={newContact.relationship}
                        onChange={(e) => setNewContact({...newContact, relationship: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        placeholder="+1 (555) 123-4567" 
                        value={newContact.phone}
                        onChange={(e) => setNewContact({...newContact, phone: e.target.value})}
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        type="email" 
                        placeholder="jane@example.com" 
                        value={newContact.email}
                        onChange={(e) => setNewContact({...newContact, email: e.target.value})}
                      />
                    </div>
                  </div>
                  
                  <DialogFooter>
                    <DialogClose asChild>
                      <Button variant="outline">Cancel</Button>
                    </DialogClose>
                    <Button onClick={handleAddContact}>Add Contact</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default SafetyNetworkSettings;
