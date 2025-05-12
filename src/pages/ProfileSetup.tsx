
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { Shield, Users, Bell, UserRound, Globe } from "lucide-react";
import PersonalInfoSection from "@/components/profile-setup/PersonalInfoSection";
import TravelPreferencesSection from "@/components/profile-setup/TravelPreferencesSection";
import SafetyPrioritiesSection from "@/components/profile-setup/SafetyPrioritiesSection";
import NotificationPreferencesSection from "@/components/profile-setup/NotificationPreferencesSection";
import EmergencyContactSection from "@/components/profile-setup/EmergencyContactSection";

const steps = [
  { id: 1, name: "Personal Info", icon: UserRound },
  { id: 2, name: "Travel Preferences", icon: Globe },
  { id: 3, name: "Safety Priorities", icon: Shield },
  { id: 4, name: "Emergency Contacts", icon: Users },
  { id: 5, name: "Notifications", icon: Bell }
];

const ProfileSetup = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [progress, setProgress] = useState(20);
  const [formData, setFormData] = useState({
    // Personal info
    profileImage: null,
    firstName: "",
    lastName: "",
    ageRange: "",
    gender: "",
    travelFrequency: "",
    
    // Travel preferences
    adventureLevel: 50,
    accommodation: [],
    transportation: [],
    travelDuration: "",
    
    // Safety priorities
    walkabilityImportance: 3,
    publicTransportImportance: 3,
    harassmentConcern: 3,
    pettyCrimeConcern: 3,
    medicalAccessImportance: 3,
    
    // Emergency contacts
    emergencyContacts: [{ name: "", relationship: "", phone: "", email: "" }],
    checkInFrequency: "daily",
    
    // Notifications
    emailNotifications: {
      safetyAlerts: true,
      travelTips: true,
      communityUpdates: false
    },
    pushNotifications: {
      safetyAlerts: true,
      destinationInfo: true,
      communityMessages: false
    }
  });

  const navigate = useNavigate();
  
  // Handle progress bar updates
  useEffect(() => {
    setProgress((currentStep / steps.length) * 100);
  }, [currentStep]);
  
  // Handle form data updates
  const updateFormData = (section, data) => {
    setFormData(prev => ({
      ...prev,
      ...data
    }));
  };
  
  // Navigate between steps
  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo(0, 0);
    }
  };
  
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo(0, 0);
    }
  };
  
  // Skip current step
  const skipStep = () => {
    nextStep();
    toast({
      title: "Step skipped",
      description: "You can always come back and complete this step later.",
    });
  };
  
  // Complete profile setup
  const completeSetup = () => {
    console.log("Profile setup complete:", formData);
    toast({
      title: "Profile setup complete!",
      description: "Your profile has been successfully set up.",
    });
    navigate("/dashboard"); // Redirect to dashboard or homepage
  };

  // Render current step
  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <PersonalInfoSection 
          formData={formData} 
          updateFormData={(data) => updateFormData('personalInfo', data)} 
        />;
      case 2:
        return <TravelPreferencesSection 
          formData={formData} 
          updateFormData={(data) => updateFormData('travelPreferences', data)} 
        />;
      case 3:
        return <SafetyPrioritiesSection 
          formData={formData} 
          updateFormData={(data) => updateFormData('safetyPriorities', data)} 
        />;
      case 4:
        return <EmergencyContactSection 
          formData={formData} 
          updateFormData={(data) => updateFormData('emergencyContacts', data)} 
        />;
      case 5:
        return <NotificationPreferencesSection 
          formData={formData} 
          updateFormData={(data) => updateFormData('notifications', data)} 
        />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-teal-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold font-montserrat text-primary mb-2">
            Set Up Your Profile
          </h1>
          <p className="text-gray-600 max-w-md mx-auto">
            Help us customize your travel safety experience. Your information helps us provide relevant recommendations.
          </p>
        </div>
        
        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">
              Step {currentStep} of {steps.length}
            </span>
            <span className="text-sm font-medium text-primary">
              {progress}% Complete
            </span>
          </div>
          <Progress value={progress} className="h-2" />
          
          {/* Step indicators */}
          <div className="flex justify-between mt-4">
            {steps.map((step) => (
              <div 
                key={step.id}
                className={`flex flex-col items-center ${
                  currentStep === step.id 
                    ? 'text-primary' 
                    : currentStep > step.id 
                      ? 'text-primary/70' 
                      : 'text-gray-400'
                }`}
              >
                <div className={`rounded-full p-2 ${
                  currentStep === step.id 
                    ? 'bg-primary/10' 
                    : currentStep > step.id 
                      ? 'bg-primary/5' 
                      : 'bg-gray-100'
                }`}>
                  <step.icon className="h-5 w-5" />
                </div>
                <span className="text-xs mt-1 hidden sm:block">{step.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Form container */}
        <div className="bg-white rounded-xl shadow-md p-6 mb-6 animate-fade-in">
          {renderStep()}
        </div>
        
        {/* Navigation buttons */}
        <div className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={prevStep} 
            disabled={currentStep === 1}
          >
            Back
          </Button>
          
          <div className="flex gap-3">
            {currentStep < steps.length && (
              <Button variant="ghost" onClick={skipStep}>
                Skip for now
              </Button>
            )}
            
            {currentStep < steps.length ? (
              <Button onClick={nextStep}>
                Next
              </Button>
            ) : (
              <Button onClick={completeSetup} className="bg-primary hover:bg-primary/90">
                Complete Setup
              </Button>
            )}
          </div>
        </div>
        
        {/* Trust indicators */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="h-4 w-4 text-primary" />
            <span>Your data is encrypted and secure</span>
          </div>
          <p>Preto.ai uses this information to personalize your safety recommendations.</p>
        </div>
      </div>
    </div>
  );
};

export default ProfileSetup;
