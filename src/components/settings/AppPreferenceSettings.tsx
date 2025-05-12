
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
  Settings,
  Languages,
  Sun,
  Moon,
  Info,
  Trash2,
  RefreshCw
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

const AppPreferenceSettings = () => {
  const { toast } = useToast();

  const handleThemeChange = (value: string) => {
    toast({
      title: "Theme Changed",
      description: `App theme has been set to ${value}.`
    });
  };

  const handleLanguageChange = (value: string) => {
    toast({
      title: "Language Changed",
      description: `App language has been set to ${value}.`
    });
  };

  const handleClearCache = () => {
    toast({
      title: "Cache Cleared",
      description: "Your app cache has been successfully cleared."
    });
  };

  return (
    <div className="space-y-6">
      {/* Language & Region */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Languages className="h-5 w-5 text-[#9b87f5]" />
            Language & Region
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="font-medium">App Language</Label>
            <Select defaultValue="en" onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
                <SelectItem value="ja">日本語</SelectItem>
                <SelectItem value="zh">中文</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="font-medium">Distance Units</Label>
            <RadioGroup defaultValue="mi">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="km" id="km" />
                <Label htmlFor="km">Kilometers</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mi" id="mi" />
                <Label htmlFor="mi">Miles</Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label className="font-medium">Date Format</Label>
            <RadioGroup defaultValue="mdy">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="mdy" id="mdy" />
                <Label htmlFor="mdy">MM/DD/YYYY</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="dmy" id="dmy" />
                <Label htmlFor="dmy">DD/MM/YYYY</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="ymd" id="ymd" />
                <Label htmlFor="ymd">YYYY/MM/DD</Label>
              </div>
            </RadioGroup>
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-[#9b87f5]" />
            Appearance
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label className="font-medium">Theme</Label>
            <RadioGroup defaultValue="system" onValueChange={handleThemeChange}>
              <div className="grid grid-cols-3 gap-2">
                <div className="flex flex-col items-center space-y-2 border rounded-md p-3 hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="light" id="light" className="sr-only" />
                  <Sun className="h-5 w-5" />
                  <Label htmlFor="light" className="text-sm">Light</Label>
                </div>
                <div className="flex flex-col items-center space-y-2 border rounded-md p-3 hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="dark" id="dark" className="sr-only" />
                  <Moon className="h-5 w-5" />
                  <Label htmlFor="dark" className="text-sm">Dark</Label>
                </div>
                <div className="flex flex-col items-center space-y-2 border rounded-md p-3 hover:bg-gray-50 cursor-pointer">
                  <RadioGroupItem value="system" id="system" className="sr-only" />
                  <Settings className="h-5 w-5" />
                  <Label htmlFor="system" className="text-sm">System</Label>
                </div>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <Label className="font-medium">Font Size</Label>
              <span className="text-sm text-muted-foreground">Normal</span>
            </div>
            <Slider 
              defaultValue={[2]} 
              max={4} 
              step={1} 
              min={0}
              onValueChange={(val) => {
                const sizes = ["Small", "Smaller", "Normal", "Larger", "Large"];
                toast({
                  title: "Font Size Changed",
                  description: `Font size set to ${sizes[val[0]]}.`
                });
              }}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>A</span>
              <span>A</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Reduce Motion</Label>
              <p className="text-sm text-muted-foreground">
                Decrease animations throughout the app
              </p>
            </div>
            <Switch onCheckedChange={(checked) => {
              toast({
                title: "Motion Preferences",
                description: `Reduced motion ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">High Contrast Mode</Label>
              <p className="text-sm text-muted-foreground">
                Increase contrast for better visibility
              </p>
            </div>
            <Switch onCheckedChange={(checked) => {
              toast({
                title: "Contrast Mode",
                description: `High contrast mode ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>
        </CardContent>
      </Card>

      {/* Data & Storage */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Trash2 className="h-5 w-5 text-[#9b87f5]" />
            Data & Storage
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="font-medium">Offline Data Access</Label>
              <p className="text-sm text-muted-foreground">
                Access critical safety information offline
              </p>
            </div>
            <Switch defaultChecked onCheckedChange={(checked) => {
              toast({
                title: "Offline Access",
                description: `Offline data access ${checked ? "enabled" : "disabled"}.`
              });
            }} />
          </div>

          <div className="space-y-2">
            <Label className="font-medium">Map Download Quality</Label>
            <Select defaultValue="standard">
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select quality" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low (Faster, less storage)</SelectItem>
                <SelectItem value="standard">Standard</SelectItem>
                <SelectItem value="high">High (More detail, more storage)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-lg bg-gray-100 p-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">App Storage</p>
              <div className="flex justify-between text-sm">
                <span>Maps Data</span>
                <span>24.5 MB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Safety Information</span>
                <span>8.2 MB</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Cached Images</span>
                <span>12.7 MB</span>
              </div>
              <div className="flex justify-between text-sm font-medium">
                <span>Total</span>
                <span>45.4 MB</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 pt-2">
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={handleClearCache}
            >
              <Trash2 className="h-4 w-4 mr-1" />
              Clear Cache
            </Button>
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={() => {
                toast({
                  title: "Refreshing Data",
                  description: "Your app data is being refreshed."
                });
              }}
            >
              <RefreshCw className="h-4 w-4 mr-1" />
              Refresh Data
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Help & Support */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5 text-[#9b87f5]" />
            Help & Support
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => {
              toast({
                title: "Help Center",
                description: "Navigating to the help center."
              });
            }}
          >
            Visit Help Center
          </Button>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => {
              toast({
                title: "Contact Support",
                description: "Opening support contact form."
              });
            }}
          >
            Contact Support
          </Button>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => {
              toast({
                title: "About App",
                description: "Opening about page with app version information."
              });
            }}
          >
            About Preto Traveler
          </Button>

          <div className="rounded-lg bg-[#9b87f5]/10 p-3 mt-2">
            <div className="flex items-start">
              <Info className="h-5 w-5 text-[#9b87f5] mt-0.5 mr-2" />
              <p className="text-sm">
                App Version: 1.2.5<br/>
                Last Updated: May 10, 2025
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="sticky bottom-16 bg-gradient-to-t from-purple-50 to-transparent pt-4 pb-2 px-4">
        <Button 
          className="w-full bg-[#9b87f5] hover:bg-[#8B5CF6]" 
          onClick={() => {
            toast({
              title: "Settings Saved",
              description: "Your app settings have been successfully updated."
            });
          }}
        >
          Save Settings
        </Button>
      </div>
    </div>
  );
};

export default AppPreferenceSettings;
