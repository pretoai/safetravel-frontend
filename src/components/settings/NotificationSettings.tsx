
import React from "react";
import { 
  Card, 
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { 
  Bell,
  BellOff,
  Mail,
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const NotificationSettings = () => {
  const { toast } = useToast();

  const handleMasterToggle = (checked: boolean) => {
    toast({
      title: "Notification Preferences Updated",
      description: `All notifications have been ${checked ? "enabled" : "disabled"}.`
    });
  };

  const saveNotificationSettings = () => {
    toast({
      title: "Notification Settings Saved",
      description: "Your notification preferences have been updated."
    });
  };

  return (
    <div className="space-y-6">
      {/* Master Toggle */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#9b87f5]" />
            Notification Settings
          </CardTitle>
          <CardDescription>
            Control what notifications you receive and how they are delivered
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-base font-medium">Enable All Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Turn on or off all notifications at once
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={handleMasterToggle} />
          </div>
        </CardContent>
      </Card>

      {/* Email Notifications */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-[#9b87f5]" />
            Email Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Safety Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Critical safety information about your destination
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Safety Alerts",
                description: `Email safety alerts ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">New Recommendations</Label>
              <p className="text-sm text-muted-foreground">
                Updates about new safety recommendations
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Recommendations",
                description: `Email recommendations ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Community Updates</Label>
              <p className="text-sm text-muted-foreground">
                News and updates from the traveler community
              </p>
            </div>
            <Switch onCheckedChange={(checked) => {
              toast({
                title: "Community Updates",
                description: `Email community updates ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Marketing Communications</Label>
              <p className="text-sm text-muted-foreground">
                Travel deals and promotional offers
              </p>
            </div>
            <Switch onCheckedChange={(checked) => {
              toast({
                title: "Marketing Emails",
                description: `Marketing emails ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>
        </CardContent>
      </Card>

      {/* Push Notifications */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-[#9b87f5]" />
            Push Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Safety Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Real-time safety alerts for your location
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Safety Alerts",
                description: `Push safety alerts ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Check-in Reminders</Label>
              <p className="text-sm text-muted-foreground">
                Reminders to check in with your safety contacts
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Check-in Reminders",
                description: `Check-in reminders ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Area Updates</Label>
              <p className="text-sm text-muted-foreground">
                Safety information about areas you're visiting
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Area Updates",
                description: `Area safety updates ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">App Updates</Label>
              <p className="text-sm text-muted-foreground">
                Information about new features and app updates
              </p>
            </div>
            <Switch onCheckedChange={(checked) => {
              toast({
                title: "App Updates",
                description: `App update notifications ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>
        </CardContent>
      </Card>

      {/* Notification Frequency */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-[#9b87f5]" />
            Notification Frequency
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="font-medium">Safety Alert Frequency</Label>
            <Select defaultValue="high">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="high">High (All alerts)</SelectItem>
                <SelectItem value="medium">Medium (Important alerts only)</SelectItem>
                <SelectItem value="low">Low (Critical alerts only)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="font-medium">Quiet Hours</Label>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm text-muted-foreground">From</Label>
                <Select defaultValue="22:00">
                  <SelectTrigger>
                    <SelectValue placeholder="Start time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="20:00">8:00 PM</SelectItem>
                    <SelectItem value="21:00">9:00 PM</SelectItem>
                    <SelectItem value="22:00">10:00 PM</SelectItem>
                    <SelectItem value="23:00">11:00 PM</SelectItem>
                    <SelectItem value="00:00">12:00 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm text-muted-foreground">To</Label>
                <Select defaultValue="07:00">
                  <SelectTrigger>
                    <SelectValue placeholder="End time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="05:00">5:00 AM</SelectItem>
                    <SelectItem value="06:00">6:00 AM</SelectItem>
                    <SelectItem value="07:00">7:00 AM</SelectItem>
                    <SelectItem value="08:00">8:00 AM</SelectItem>
                    <SelectItem value="09:00">9:00 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center mt-2">
              <Switch id="quiet-hours" />
              <Label htmlFor="quiet-hours" className="ml-2">Enable quiet hours</Label>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Only critical safety alerts will override quiet hours
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="sticky bottom-16 bg-gradient-to-t from-purple-50 to-transparent pt-4 pb-2 px-4">
        <Button 
          className="w-full bg-[#9b87f5] hover:bg-[#8B5CF6]" 
          onClick={saveNotificationSettings}
        >
          Save Notification Preferences
        </Button>
      </div>
    </div>
  );
};

export default NotificationSettings;
