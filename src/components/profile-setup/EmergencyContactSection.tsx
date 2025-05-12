
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle, Plus, Trash2 } from "lucide-react";

interface EmergencyContactSectionProps {
  formData: any;
  updateFormData: (data: any) => void;
}

interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email: string;
}

const EmergencyContactSection = ({ formData, updateFormData }: EmergencyContactSectionProps) => {
  const addContact = () => {
    const updatedContacts = [
      ...formData.emergencyContacts,
      { name: "", relationship: "", phone: "", email: "" }
    ];
    updateFormData({ emergencyContacts: updatedContacts });
  };
  
  const removeContact = (index: number) => {
    const updatedContacts = formData.emergencyContacts.filter((_: any, i: number) => i !== index);
    updateFormData({ emergencyContacts: updatedContacts });
  };
  
  const updateContact = (index: number, field: keyof EmergencyContact, value: string) => {
    const updatedContacts = formData.emergencyContacts.map((contact: EmergencyContact, i: number) => {
      if (i === index) {
        return { ...contact, [field]: value };
      }
      return contact;
    });
    updateFormData({ emergencyContacts: updatedContacts });
  };
  
  const handleCheckInFrequencyChange = (value: string) => {
    updateFormData({ checkInFrequency: value });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold font-montserrat text-gray-800 mb-2">
          Emergency Contacts
        </h2>
        <p className="text-gray-600">
          Add contacts who should be notified in case of emergency
        </p>
      </div>
      
      {/* Emergency contacts */}
      <div className="space-y-6">
        {formData.emergencyContacts.map((contact: EmergencyContact, index: number) => (
          <div key={index} className="p-4 border rounded-lg bg-gray-50">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-medium">
                {index === 0 ? "Primary Contact" : `Additional Contact ${index}`}
              </h3>
              {formData.emergencyContacts.length > 1 && (
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={() => removeContact(index)} 
                  className="h-8 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-1" />
                  Remove
                </Button>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor={`contact-name-${index}`}>Name</Label>
                <Input 
                  id={`contact-name-${index}`}
                  value={contact.name} 
                  onChange={(e) => updateContact(index, "name", e.target.value)}
                  placeholder="Contact name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor={`contact-relationship-${index}`}>Relationship</Label>
                <Input 
                  id={`contact-relationship-${index}`}
                  value={contact.relationship} 
                  onChange={(e) => updateContact(index, "relationship", e.target.value)}
                  placeholder="Friend, Family, etc."
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor={`contact-phone-${index}`}>Phone Number</Label>
                <Input 
                  id={`contact-phone-${index}`}
                  value={contact.phone} 
                  onChange={(e) => updateContact(index, "phone", e.target.value)}
                  placeholder="+1 (555) 123-4567"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor={`contact-email-${index}`}>Email</Label>
                <Input 
                  id={`contact-email-${index}`}
                  value={contact.email} 
                  onChange={(e) => updateContact(index, "email", e.target.value)}
                  placeholder="contact@example.com"
                  type="email"
                />
              </div>
            </div>
          </div>
        ))}
        
        <Button 
          variant="outline" 
          onClick={addContact}
          className="w-full border-dashed"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Another Contact
        </Button>
      </div>
      
      {/* Check-in frequency */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Label>Check-in Frequency</Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <HelpCircle className="h-4 w-4 text-gray-400" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="w-[250px] text-xs">
                  We'll remind you to check in with your emergency contacts at this frequency.
                  If you miss a check-in, we can send them an alert based on your settings.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        
        <Select 
          value={formData.checkInFrequency} 
          onValueChange={handleCheckInFrequencyChange}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select check-in frequency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="daily">Daily</SelectItem>
            <SelectItem value="every-other-day">Every Other Day</SelectItem>
            <SelectItem value="twice-weekly">Twice Weekly</SelectItem>
            <SelectItem value="weekly">Weekly</SelectItem>
            <SelectItem value="manual">Manual Check-ins Only</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Safety verification preview */}
      <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
        <h3 className="font-medium text-gray-800 mb-2">Emergency Contact System</h3>
        <p className="text-sm text-gray-600">
          Your emergency contacts will only be notified if:
        </p>
        <ul className="list-disc list-inside text-sm text-gray-600 mt-2 space-y-1">
          <li>You miss a scheduled check-in and don't respond to our follow-up</li>
          <li>You manually trigger an emergency alert</li>
          <li>You enable automatic alerts for specific safety conditions</li>
        </ul>
        <div className="mt-3 text-sm font-medium text-primary">
          You'll be able to test this system with your contacts after setup
        </div>
      </div>
    </div>
  );
};

export default EmergencyContactSection;
