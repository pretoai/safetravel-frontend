
import React from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Bell } from "lucide-react";

interface NotificationPreferencesSectionProps {
  formData: any;
  updateFormData: (data: any) => void;
}

const NotificationPreferencesSection = ({ formData, updateFormData }: NotificationPreferencesSectionProps) => {
  const updateEmailNotification = (key: string, checked: boolean) => {
    updateFormData({
      emailNotifications: {
        ...formData.emailNotifications,
        [key]: checked
      }
    });
  };
  
  const updatePushNotification = (key: string, checked: boolean) => {
    updateFormData({
      pushNotifications: {
        ...formData.pushNotifications,
        [key]: checked
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold font-montserrat text-gray-800 mb-2">
          Notification Preferences
        </h2>
        <p className="text-gray-600">
          Control how and when you receive updates and safety alerts
        </p>
      </div>
      
      {/* Email Notifications */}
      <div className="space-y-4">
        <h3 className="font-medium text-base">Email Notifications</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm">Safety Alerts</Label>
              <p className="text-xs text-gray-500">
                Critical safety information about your destinations
              </p>
            </div>
            <Switch 
              checked={formData.emailNotifications?.safetyAlerts} 
              onCheckedChange={(checked) => updateEmailNotification("safetyAlerts", checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm">Travel Tips</Label>
              <p className="text-xs text-gray-500">
                Weekly tips for safer travel based on your preferences
              </p>
            </div>
            <Switch 
              checked={formData.emailNotifications?.travelTips} 
              onCheckedChange={(checked) => updateEmailNotification("travelTips", checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm">Community Updates</Label>
              <p className="text-xs text-gray-500">
                Monthly updates about the Preto.ai community
              </p>
            </div>
            <Switch 
              checked={formData.emailNotifications?.communityUpdates} 
              onCheckedChange={(checked) => updateEmailNotification("communityUpdates", checked)}
            />
          </div>
        </div>
      </div>
      
      {/* Push Notifications */}
      <div className="space-y-4">
        <h3 className="font-medium text-base">Push Notifications</h3>
        
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm">Safety Alerts</Label>
              <p className="text-xs text-gray-500">
                Immediate alerts about safety concerns in your area
              </p>
            </div>
            <Switch 
              checked={formData.pushNotifications?.safetyAlerts} 
              onCheckedChange={(checked) => updatePushNotification("safetyAlerts", checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm">Destination Information</Label>
              <p className="text-xs text-gray-500">
                Updates about places you're visiting or plan to visit
              </p>
            </div>
            <Switch 
              checked={formData.pushNotifications?.destinationInfo} 
              onCheckedChange={(checked) => updatePushNotification("destinationInfo", checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-sm">Community Messages</Label>
              <p className="text-xs text-gray-500">
                Messages from other travelers or community updates
              </p>
            </div>
            <Switch 
              checked={formData.pushNotifications?.communityMessages} 
              onCheckedChange={(checked) => updatePushNotification("communityMessages", checked)}
            />
          </div>
        </div>
      </div>
      
      {/* Notification Details */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="notification-details">
          <AccordionTrigger className="text-sm">
            When will I receive notifications?
          </AccordionTrigger>
          <AccordionContent>
            <div className="text-sm space-y-3 py-2">
              <p>Safety alerts are sent immediately when:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li>A safety incident is reported near your location</li>
                <li>Official travel advisories change for your destination</li>
                <li>You enter an area with known safety concerns</li>
                <li>Your emergency contact check-in is overdue</li>
              </ul>
              
              <p className="pt-2">Other notifications follow these schedules:</p>
              <ul className="list-disc list-inside space-y-1 text-gray-600">
                <li>Travel tips: Weekly on Mondays</li>
                <li>Community updates: First Monday of each month</li>
                <li>Destination information: Three days before your planned arrival</li>
              </ul>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      
      {/* Trust badge */}
      <div className="bg-secondary/5 p-4 rounded-lg border border-secondary/10 flex gap-3">
        <Bell className="h-5 w-5 text-secondary flex-shrink-0 mt-1" />
        <div className="text-sm">
          <h3 className="font-medium text-gray-800 mb-1">Important Safety Notifications</h3>
          <p className="text-gray-600">
            Critical safety alerts cannot be disabled and will always be sent to ensure your security 
            while traveling. These include emergency alerts, SOS responses, and severe safety warnings.
          </p>
        </div>
      </div>
      
      {/* Community stats */}
      <div className="text-center text-sm text-gray-500 pt-2">
        <p>Join <span className="font-medium text-primary">5,000+</span> women who receive personalized safety updates</p>
      </div>
    </div>
  );
};

export default NotificationPreferencesSection;
