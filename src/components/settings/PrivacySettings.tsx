
import React from "react";
import { 
  Card, 
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { 
  Info, 
  Download, 
  MapPin, 
  Lock,
  Shield,
  Eye,
  EyeOff
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PrivacySettings = () => {
  const { toast } = useToast();

  const handleLocationShareChange = (checked: boolean) => {
    toast({
      title: "Location Sharing Updated",
      description: `Location sharing has been ${checked ? "enabled" : "disabled"}.`
    });
  };

  const handleDataDownload = () => {
    toast({
      title: "Data Export Requested",
      description: "Your data download is being prepared. You will receive an email when it's ready."
    });
  };

  return (
    <div className="space-y-6">
      {/* Location Sharing Settings */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-[#9b87f5]" />
            Location Sharing
          </CardTitle>
          <CardDescription>
            Control how your location information is used
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Always Share Location */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Share Location Always</Label>
              <p className="text-sm text-muted-foreground">
                Allow the app to access your location even when closed
              </p>
            </div>
            <Switch onCheckedChange={handleLocationShareChange} />
          </div>

          {/* Share While Using App */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Share While Using App</Label>
              <p className="text-sm text-muted-foreground">
                Allow location access only when the app is open
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={handleLocationShareChange} />
          </div>

          {/* Location History */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Save Location History</Label>
              <p className="text-sm text-muted-foreground">
                Store your travel history to improve recommendations
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Location History",
                description: `Location history ${checked ? "will be saved" : "will not be saved"}.`
              });
            }} />
          </div>

          {/* Location Precision */}
          <div className="space-y-2">
            <Label className="font-medium">Location Precision</Label>
            <Select defaultValue="precise">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select precision" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="precise">Precise (Exact location)</SelectItem>
                <SelectItem value="approximate">Approximate (Within 1km)</SelectItem>
                <SelectItem value="city">City Level Only</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Reducing precision may affect safety features that require exact location
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Data Privacy */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-[#9b87f5]" />
            Data Privacy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Data Usage Consent */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Share Anonymized Travel Data</Label>
              <p className="text-sm text-muted-foreground">
                Help improve safety recommendations for all travelers
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Data Sharing Preference",
                description: `Anonymized data sharing has been ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          {/* Profile Visibility */}
          <div className="space-y-2">
            <Label className="font-medium">Profile Visibility</Label>
            <Select defaultValue="friends">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Who can see your profile" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="public">Public (Anyone)</SelectItem>
                <SelectItem value="friends">Friends Only</SelectItem>
                <SelectItem value="private">Private (Only me)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Third-party Data Sharing */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Third-party Data Sharing</Label>
              <p className="text-sm text-muted-foreground">
                Share data with trusted safety partners
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Third-party Sharing",
                description: `Data sharing with partners has been ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          {/* Allow Data Collection */}
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Allow Analytics</Label>
              <p className="text-sm text-muted-foreground">
                Help us improve the app with usage data
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Analytics Preference",
                description: `Analytics collection has been ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>
        </CardContent>
        <CardFooter>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={handleDataDownload}
          >
            <Download className="h-4 w-4 mr-2" />
            Download My Data
          </Button>
        </CardFooter>
      </Card>

      {/* Privacy Information */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-[#9b87f5]" />
            Privacy Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Privacy Policy</Label>
              <p className="text-sm text-muted-foreground">
                Read our detailed privacy policy
              </p>
            </div>
            <Button variant="ghost" size="icon">
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Terms of Service</Label>
              <p className="text-sm text-muted-foreground">
                Review our terms and conditions
              </p>
            </div>
            <Button variant="ghost" size="icon">
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Data Retention Policy</Label>
              <p className="text-sm text-muted-foreground">
                Learn how long we keep your data
              </p>
            </div>
            <Button variant="ghost" size="icon">
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          <div className="rounded-lg bg-purple-50 p-3 mt-2">
            <div className="flex items-start">
              <Shield className="h-5 w-5 text-[#9b87f5] mt-0.5 mr-2" />
              <p className="text-sm text-purple-900">
                Your privacy and safety are our top priorities. We only collect and use data that helps keep you safe during your travels.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PrivacySettings;
