
import React, { useState } from "react";
import { Shield, User, Bell, Phone, Clock, Calendar, MapPin, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

interface Contact {
  id: string;
  name: string;
  phone: string;
  email?: string;
  relationship: string;
  isPrimary: boolean;
  avatar?: string;
}

interface CheckInSchedule {
  id: string;
  frequency: "daily" | "custom";
  time?: string;
  days?: string[];
  isEnabled: boolean;
}

const SafetyBuddySystem: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: "1",
      name: "Jane Smith",
      phone: "+1 (555) 123-4567",
      email: "jane.smith@example.com",
      relationship: "Friend",
      isPrimary: true,
    },
    {
      id: "2",
      name: "Robert Johnson",
      phone: "+1 (555) 987-6543",
      email: "robert@example.com",
      relationship: "Family",
      isPrimary: false,
    },
  ]);
  
  const [checkInSchedule, setCheckInSchedule] = useState<CheckInSchedule>({
    id: "default",
    frequency: "daily",
    time: "20:00",
    isEnabled: true,
  });
  
  const [newContact, setNewContact] = useState<Omit<Contact, "id" | "isPrimary">>({
    name: "",
    phone: "",
    email: "",
    relationship: "",
  });
  
  const [contactDialogOpen, setContactDialogOpen] = useState(false);

  // Handler for adding a new emergency contact
  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) {
      toast({
        title: "Missing information",
        description: "Please provide at least a name and phone number",
        variant: "destructive",
      });
      return;
    }

    const contact: Contact = {
      id: String(Date.now()),
      ...newContact,
      isPrimary: contacts.length === 0, // First contact becomes primary if none exists
    };

    setContacts([...contacts, contact]);
    setContactDialogOpen(false);
    
    setNewContact({
      name: "",
      phone: "",
      email: "",
      relationship: "",
    });

    toast({
      title: "Contact added",
      description: `${contact.name} has been added as an emergency contact`,
    });
  };

  // Handler for setting a contact as primary
  const setPrimaryContact = (id: string) => {
    setContacts(
      contacts.map((contact) => ({
        ...contact,
        isPrimary: contact.id === id,
      }))
    );

    toast({
      title: "Primary contact updated",
      description: "Your primary emergency contact has been updated",
    });
  };

  // Handler for removing a contact
  const removeContact = (id: string) => {
    const contactToRemove = contacts.find(c => c.id === id);
    const isPrimary = contactToRemove?.isPrimary || false;
    
    const filteredContacts = contacts.filter((contact) => contact.id !== id);
    
    // If the removed contact was primary, set the first remaining contact as primary
    if (isPrimary && filteredContacts.length > 0) {
      filteredContacts[0].isPrimary = true;
    }
    
    setContacts(filteredContacts);

    toast({
      title: "Contact removed",
      description: "The emergency contact has been removed",
    });
  };

  // Handler for updating check-in schedule
  const updateCheckInSchedule = (partialSchedule: Partial<CheckInSchedule>) => {
    setCheckInSchedule({
      ...checkInSchedule,
      ...partialSchedule,
    });

    toast({
      title: "Schedule updated",
      description: "Your safety check-in schedule has been updated",
    });
  };

  // Function to trigger a mock emergency call
  const triggerEmergencyCall = () => {
    const primaryContact = contacts.find((c) => c.isPrimary);
    
    if (primaryContact) {
      toast({
        title: "Emergency contact initiated",
        description: `Calling ${primaryContact.name} at ${primaryContact.phone}...`,
      });
    } else {
      toast({
        title: "No primary contact",
        description: "Please set a primary emergency contact first",
        variant: "destructive",
      });
    }
  };
  
  // Function to get initials from name
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  // Handler for safety check-in
  const performSafetyCheckIn = () => {
    toast({
      title: "Safety check-in complete",
      description: "Your safety buddies have been notified that you're safe",
    });
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center">
              <Shield className="mr-2 h-5 w-5 text-primary" />
              Safety Buddy System
            </h2>
            <Button 
              variant="destructive"
              size="sm"
              className="gap-1"
              onClick={triggerEmergencyCall}
            >
              <Phone className="h-4 w-4" />
              Emergency
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium">Active Safety Features</h3>
            <div className="grid gap-1.5">
              <div className="flex gap-2">
                <Label htmlFor="safety-check-enabled">Automatic Check-ins</Label>
                <Switch 
                  id="safety-check-enabled" 
                  checked={checkInSchedule.isEnabled}
                  onCheckedChange={(checked) => 
                    updateCheckInSchedule({ isEnabled: checked })
                  }
                />
              </div>
            </div>
          </div>

          {/* Safety Check-in Schedule */}
          <Card className="border border-muted">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium flex items-center">
                  <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                  Check-in Schedule
                </h3>
                {checkInSchedule.isEnabled ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    Enabled
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-gray-50 text-gray-700 border-gray-200">
                    Disabled
                  </Badge>
                )}
              </div>
              
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label htmlFor="check-in-frequency" className="text-xs">Frequency</Label>
                    <select
                      id="check-in-frequency"
                      value={checkInSchedule.frequency}
                      onChange={(e) => updateCheckInSchedule({ frequency: e.target.value as "daily" | "custom" })}
                      className="w-full border rounded p-2 text-sm mt-1"
                    >
                      <option value="daily">Daily</option>
                      <option value="custom">Custom Schedule</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="check-in-time" className="text-xs">Time</Label>
                    <Input
                      id="check-in-time"
                      type="time"
                      value={checkInSchedule.time}
                      onChange={(e) => updateCheckInSchedule({ time: e.target.value })}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="text-xs text-muted-foreground mt-1">
                  <Info className="inline h-3 w-3 mr-1" />
                  Safety buddies will be alerted if you miss a scheduled check-in
                </div>
                
                <div className="mt-3">
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    className="w-full"
                    onClick={performSafetyCheckIn}
                  >
                    <Bell className="mr-2 h-4 w-4" />
                    Check in now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium">Emergency Contacts</h3>
              <Dialog open={contactDialogOpen} onOpenChange={setContactDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <User className="mr-2 h-4 w-4" />
                    Add Contact
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Add Emergency Contact</DialogTitle>
                    <DialogDescription>
                      Add a trusted person who can be contacted in case of emergency
                    </DialogDescription>
                  </DialogHeader>

                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="name">Name</Label>
                      <Input
                        id="name"
                        placeholder="Full name"
                        value={newContact.name}
                        onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        placeholder="Phone number"
                        value={newContact.phone}
                        onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="email">Email (Optional)</Label>
                      <Input
                        id="email"
                        placeholder="Email address"
                        value={newContact.email}
                        onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="relationship">Relationship</Label>
                      <select
                        id="relationship"
                        value={newContact.relationship}
                        onChange={(e) => setNewContact({ ...newContact, relationship: e.target.value })}
                        className="border rounded p-2"
                      >
                        <option value="">Select relationship</option>
                        <option value="Family">Family</option>
                        <option value="Friend">Friend</option>
                        <option value="Partner">Partner</option>
                        <option value="Colleague">Colleague</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={handleAddContact}>Add Contact</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-2">
              {contacts.length > 0 ? (
                contacts.map((contact) => (
                  <div
                    key={contact.id}
                    className={`p-3 border rounded-md ${
                      contact.isPrimary ? "bg-primary/5 border-primary/20" : "bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          {contact.avatar ? (
                            <AvatarImage src={contact.avatar} />
                          ) : (
                            <AvatarFallback>
                              {getInitials(contact.name)}
                            </AvatarFallback>
                          )}
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-1">
                            <p className="text-sm font-medium">{contact.name}</p>
                            {contact.isPrimary && (
                              <Badge variant="outline" className="text-xs px-1 py-0">Primary</Badge>
                            )}
                          </div>
                          <p className="text-xs text-gray-500">
                            {contact.relationship} • {contact.phone}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {!contact.isPrimary && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 px-2 text-xs"
                            onClick={() => setPrimaryContact(contact.id)}
                          >
                            Set Primary
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-red-600"
                          onClick={() => removeContact(contact.id)}
                        >
                          <Phone className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-sm text-gray-500">
                  No emergency contacts added yet
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions Section */}
      <div className="grid grid-cols-2 gap-3">
        <Button className="gap-2" variant="outline">
          <MapPin className="h-4 w-4" /> 
          Share Location
        </Button>
        <Button className="gap-2" variant="outline">
          <Calendar className="h-4 w-4" />
          Schedule Check-in
        </Button>
      </div>
    </div>
  );
};

export default SafetyBuddySystem;
