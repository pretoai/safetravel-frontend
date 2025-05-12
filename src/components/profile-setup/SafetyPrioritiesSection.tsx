
import React from "react";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";

interface SafetyPrioritiesSectionProps {
  formData: any;
  updateFormData: (data: any) => void;
}

const safetyPriorities = [
  {
    id: "walkabilityImportance",
    label: "Walkability",
    description: "How important is it to safely navigate an area on foot?",
  },
  {
    id: "publicTransportImportance",
    label: "Public Transportation",
    description: "How important is safe and reliable public transportation?",
  },
  {
    id: "harassmentConcern",
    label: "Harassment",
    description: "How concerned are you about verbal or physical harassment?",
  },
  {
    id: "pettyCrimeConcern",
    label: "Petty Crime",
    description: "How concerned are you about theft or scams?",
  },
  {
    id: "medicalAccessImportance",
    label: "Medical Access",
    description: "How important is access to quality medical care?",
  },
];

const SafetyPrioritiesSection = ({ formData, updateFormData }: SafetyPrioritiesSectionProps) => {
  const handleRatingChange = (id: string, value: number) => {
    updateFormData({ [id]: value });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-semibold font-montserrat text-gray-800 mb-2">
          Safety Priorities
        </h2>
        <p className="text-gray-600">
          Rank these safety concerns to help us tailor recommendations to your needs
        </p>
      </div>
      
      {/* Safety priorities rating */}
      <div className="space-y-6">
        {safetyPriorities.map((priority) => (
          <div key={priority.id} className="space-y-3">
            <div className="flex items-center gap-2">
              <Label className="text-base">{priority.label}</Label>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <HelpCircle className="h-4 w-4 text-gray-400" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="w-[200px] text-xs">{priority.description}</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  className={`flex-1 h-12 rounded-md border transition-all ${
                    formData[priority.id] === value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-gray-200 hover:border-primary/50 hover:bg-primary/5"
                  }`}
                  onClick={() => handleRatingChange(priority.id, value)}
                >
                  {value}
                </button>
              ))}
            </div>
            
            <div className="flex justify-between text-xs text-gray-500">
              <span>Less important</span>
              <span>More important</span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Safety assessment info box */}
      <div className="bg-primary/5 p-4 rounded-lg border border-primary/10">
        <h3 className="font-medium text-gray-800 mb-2">How Your Priorities Help</h3>
        <p className="text-sm text-gray-600">
          Your safety priorities directly influence the destinations we highlight and the 
          safety insights we provide. You'll see personalized safety scores based on what 
          matters most to you.
        </p>
      </div>
    </div>
  );
};

export default SafetyPrioritiesSection;
