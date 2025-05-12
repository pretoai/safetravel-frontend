import React, { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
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
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { HelpCircle, Upload, Shield } from "lucide-react";

interface PersonalInfoSectionProps {
  formData: any;
  updateFormData: (data: any) => void;
}

const PersonalInfoSection = ({ formData, updateFormData }: PersonalInfoSectionProps) => {
  const [profileImagePreview, setProfileImagePreview] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateFormData({ [e.target.name]: e.target.value });
  };
  
  const handleSelectChange = (name: string, value: string) => {
    updateFormData({ [name]: value });
  };
  
  const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      updateFormData({ profileImage: file });
      
      // Create a preview
      const reader = new FileReader();
      reader.onload = () => {
        setProfileImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold font-montserrat text-gray-800 mb-2">
          Personal Information
        </h2>
        <p className="text-gray-600">
          Help us get to know you better to personalize your experience
        </p>
      </div>
      
      {/* Profile Image Upload */}
      <div className="flex flex-col items-center mb-6">
        <div className="relative group">
          <Avatar className="h-24 w-24">
            {profileImagePreview ? (
              <AvatarImage src={profileImagePreview} alt="Profile" />
            ) : (
              <AvatarFallback className="bg-primary/10 text-primary text-lg">
                {formData.firstName ? formData.firstName.charAt(0).toUpperCase() : "P"}
              </AvatarFallback>
            )}
          </Avatar>
          <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
            <Upload className="h-6 w-6 text-white" />
          </div>
          <input 
            type="file" 
            accept="image/*" 
            onChange={handleProfileImageChange}
            className="absolute inset-0 opacity-0 cursor-pointer" 
          />
        </div>
        <p className="mt-2 text-sm text-gray-500">Upload a profile photo (optional)</p>
      </div>
      
      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name</Label>
          <Input 
            id="firstName"
            name="firstName"
            value={formData.firstName} 
            onChange={handleInputChange}
            placeholder="Enter your first name"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input 
            id="lastName"
            name="lastName"
            value={formData.lastName}
            onChange={handleInputChange}
            placeholder="Enter your last name"
          />
        </div>
      </div>
      
      {/* Age Range */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Label htmlFor="ageRange">Age Range</Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <HelpCircle className="h-4 w-4 text-gray-400" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="w-[200px] text-xs">
                  We use this for demographic insights and to customize safety recommendations.
                  Your specific age is never shared.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Select 
          value={formData.ageRange} 
          onValueChange={(value) => handleSelectChange("ageRange", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select your age range" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="18-24">18-24</SelectItem>
            <SelectItem value="25-34">25-34</SelectItem>
            <SelectItem value="35-44">35-44</SelectItem>
            <SelectItem value="45-54">45-54</SelectItem>
            <SelectItem value="55-64">55-64</SelectItem>
            <SelectItem value="65+">65+</SelectItem>
            <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Gender Selection */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Label htmlFor="gender">Gender</Label>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <HelpCircle className="h-4 w-4 text-gray-400" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="w-[200px] text-xs">
                  This helps us provide relevant safety recommendations based on gender-specific 
                  safety considerations in different locations.
                </p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Select 
          value={formData.gender} 
          onValueChange={(value) => handleSelectChange("gender", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select your gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="female">Female</SelectItem>
            <SelectItem value="male">Male</SelectItem>
            <SelectItem value="non-binary">Non-binary</SelectItem>
            <SelectItem value="other">Other</SelectItem>
            <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Travel Frequency */}
      <div className="space-y-2">
        <Label htmlFor="travelFrequency">How often do you travel?</Label>
        <Select 
          value={formData.travelFrequency} 
          onValueChange={(value) => handleSelectChange("travelFrequency", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select travel frequency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rarely">Rarely (once a year or less)</SelectItem>
            <SelectItem value="occasionally">Occasionally (2-3 times a year)</SelectItem>
            <SelectItem value="frequently">Frequently (4-6 times a year)</SelectItem>
            <SelectItem value="very-frequently">Very frequently (monthly or more)</SelectItem>
            <SelectItem value="digital-nomad">I'm a digital nomad</SelectItem>
          </SelectContent>
        </Select>
      </div>
      
      {/* Verification Badge Preview */}
      <div className="bg-primary/5 p-4 rounded-lg border border-primary/10 flex items-center gap-3">
        <Shield className="h-5 w-5 text-primary" />
        <div className="text-sm">
          <p className="font-medium text-gray-800">Complete your profile for a Verified Traveler Badge</p>
          <p className="text-gray-600">Verified profiles receive priority safety notifications and community access</p>
        </div>
      </div>
    </div>
  );
};

export default PersonalInfoSection;
