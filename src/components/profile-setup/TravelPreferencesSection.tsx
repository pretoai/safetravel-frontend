
import React from "react";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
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
import { HelpCircle } from "lucide-react";

interface TravelPreferencesSectionProps {
  formData: any;
  updateFormData: (data: any) => void;
}

const accommodationOptions = [
  { id: "hotels", label: "Hotels" },
  { id: "hostels", label: "Hostels" },
  { id: "airbnb", label: "Airbnb / Vacation Rentals" },
  { id: "couchsurfing", label: "Couchsurfing" },
  { id: "friends", label: "Friends/Family" },
];

const transportationOptions = [
  { id: "public-transport", label: "Public Transportation" },
  { id: "rental-car", label: "Rental Car" },
  { id: "taxi", label: "Taxi/Rideshare" },
  { id: "walking", label: "Walking" },
  { id: "biking", label: "Biking" },
];

const TravelPreferencesSection = ({ formData, updateFormData }: TravelPreferencesSectionProps) => {
  const handleSliderChange = (value: number[]) => {
    updateFormData({ adventureLevel: value[0] });
  };
  
  const handleCheckboxChange = (id: string, type: "accommodation" | "transportation") => {
    const currentValues = [...(formData[type] || [])];
    
    if (currentValues.includes(id)) {
      updateFormData({ [type]: currentValues.filter((item) => item !== id) });
    } else {
      updateFormData({ [type]: [...currentValues, id] });
    }
  };
  
  const handleSelectChange = (name: string, value: string) => {
    updateFormData({ [name]: value });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold font-montserrat text-gray-800 mb-2">
          Travel Preferences
        </h2>
        <p className="text-gray-600">
          Tell us about how you like to travel to receive more relevant recommendations
        </p>
      </div>
      
      {/* Adventure Level Slider */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Label>Adventure Level</Label>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-gray-400" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-[200px] text-xs">
                    This helps us understand your comfort level with new experiences and 
                    potentially uncertain situations while traveling.
                  </p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <span className="text-sm font-medium text-primary">
            {formData.adventureLevel < 33 ? "Cautious" : 
             formData.adventureLevel < 66 ? "Balanced" : "Adventurous"}
          </span>
        </div>
        <Slider
          defaultValue={[formData.adventureLevel || 50]}
          max={100}
          step={1}
          onValueChange={handleSliderChange}
          className="py-4"
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>Cautious</span>
          <span>Balanced</span>
          <span>Adventurous</span>
        </div>
      </div>
      
      {/* Accommodation Preferences */}
      <div className="space-y-3">
        <Label className="text-base">Accommodation Preferences</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {accommodationOptions.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <Checkbox 
                id={`accommodation-${option.id}`} 
                checked={formData.accommodation?.includes(option.id)}
                onCheckedChange={() => handleCheckboxChange(option.id, "accommodation")}
              />
              <label 
                htmlFor={`accommodation-${option.id}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {option.label}
              </label>
            </div>
          ))}
        </div>
      </div>
      
      {/* Transportation Preferences */}
      <div className="space-y-3">
        <Label className="text-base">Transportation Preferences</Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {transportationOptions.map((option) => (
            <div key={option.id} className="flex items-center space-x-2">
              <Checkbox 
                id={`transportation-${option.id}`} 
                checked={formData.transportation?.includes(option.id)}
                onCheckedChange={() => handleCheckboxChange(option.id, "transportation")}
              />
              <label 
                htmlFor={`transportation-${option.id}`}
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {option.label}
              </label>
            </div>
          ))}
        </div>
      </div>
      
      {/* Travel Duration */}
      <div className="space-y-2">
        <Label>Typical Travel Duration</Label>
        <Select 
          value={formData.travelDuration} 
          onValueChange={(value) => handleSelectChange("travelDuration", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select typical trip length" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="day-trip">Day trips</SelectItem>
            <SelectItem value="weekend">Weekend trips (2-3 days)</SelectItem>
            <SelectItem value="short">Short trips (4-7 days)</SelectItem>
            <SelectItem value="medium">Medium trips (1-2 weeks)</SelectItem>
            <SelectItem value="long">Long trips (2-4 weeks)</SelectItem>
            <SelectItem value="extended">Extended travel (1+ months)</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Community Stats */}
      <div className="bg-secondary/5 p-4 rounded-lg border border-secondary/10">
        <h3 className="font-medium text-gray-800 mb-2">Community Insight</h3>
        <p className="text-sm text-gray-600 mb-3">
          <span className="font-medium">5,000+</span> women with similar travel preferences
          use Preto.ai to explore confidently
        </p>
        <div className="text-xs text-gray-500">
          Your preferences help us match you with relevant safety insights from travelers like you
        </div>
      </div>
    </div>
  );
};

export default TravelPreferencesSection;
