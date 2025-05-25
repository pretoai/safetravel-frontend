
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { Shield, AlertTriangle, Phone, MapPin, Users, Luggage } from "lucide-react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const SafetyTips = () => {
  const tipCategories = [
    {
      icon: Shield,
      title: "Pre-Travel Preparation",
      description: "Essential steps to take before you leave home",
      tips: [
        "Research your destination thoroughly, including current safety conditions",
        "Register with your embassy or consulate",
        "Share your itinerary with trusted contacts",
        "Purchase comprehensive travel insurance",
        "Make copies of important documents",
        "Learn basic phrases in the local language"
      ]
    },
    {
      icon: Luggage,
      title: "Packing Smart",
      description: "What to pack for safety and security",
      tips: [
        "Pack light and avoid expensive jewelry",
        "Carry a dummy wallet with small bills",
        "Bring a portable door lock for accommodations",
        "Pack a first aid kit with essential medications",
        "Include a whistle and personal alarm",
        "Bring backup chargers and power banks"
      ]
    },
    {
      icon: MapPin,
      title: "Accommodation Safety",
      description: "Choosing and staying safely in accommodations",
      tips: [
        "Book accommodations in safe neighborhoods",
        "Read recent reviews from solo female travelers",
        "Choose higher floors (but not too high for emergency exit)",
        "Verify locks and security features upon arrival",
        "Keep valuables in hotel safes or hidden",
        "Trust your instincts about the accommodation"
      ]
    },
    {
      icon: Users,
      title: "Social Interactions",
      description: "Staying safe while meeting new people",
      tips: [
        "Be cautious about sharing personal information",
        "Meet new people in public places",
        "Trust your instincts about people you meet",
        "Avoid excessive alcohol consumption",
        "Keep your drinks covered and never leave them unattended",
        "Have an exit strategy for social situations"
      ]
    },
    {
      icon: Phone,
      title: "Communication & Technology",
      description: "Using technology to stay safe and connected",
      tips: [
        "Keep your phone charged and carry backup power",
        "Share your location with trusted contacts",
        "Use reputable ride-sharing apps",
        "Avoid using public WiFi for sensitive activities",
        "Keep emergency numbers easily accessible",
        "Consider getting a local SIM card or international plan"
      ]
    },
    {
      icon: AlertTriangle,
      title: "Emergency Preparedness",
      description: "Being ready for unexpected situations",
      tips: [
        "Know local emergency numbers and procedures",
        "Identify nearest embassy or consulate",
        "Keep emergency cash in multiple currencies",
        "Have a communication plan with family/friends",
        "Know how to access medical care",
        "Understand local laws and customs"
      ]
    }
  ];

  const emergencyChecklist = [
    "Do I have local emergency numbers saved?",
    "Do I know the address of my accommodation?",
    "Do I have backup copies of important documents?",
    "Do I have emergency cash in local currency?",
    "Do I have my embassy's contact information?",
    "Do I have travel insurance documents accessible?",
    "Do I have a communication plan with home?",
    "Do I have backup charging methods for my phone?"
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold font-montserrat mb-6">Travel Safety Tips</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Comprehensive safety guidance to help you travel confidently and securely, wherever your adventures take you.
            </p>
          </div>
        </section>

        {/* Quick Safety Reminder */}
        <section className="py-8 px-4 sm:px-6 lg:px-8 bg-yellow-50 border-l-4 border-yellow-400">
          <div className="container mx-auto">
            <div className="flex items-start">
              <AlertTriangle className="h-6 w-6 text-yellow-600 mt-1 mr-3" />
              <div>
                <h3 className="font-bold text-yellow-800">Remember: Trust Your Instincts</h3>
                <p className="text-yellow-700">
                  Your intuition is one of your most powerful safety tools. If something feels wrong, remove yourself from the situation immediately.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Safety Tips by Category */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">Essential Safety Categories</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {tipCategories.map((category, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <category.icon className="h-8 w-8 text-primary mb-2" />
                    <CardTitle>{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {category.tips.map((tip, tipIndex) => (
                        <li key={tipIndex} className="text-sm text-gray-700 flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Emergency Checklist */}
        <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">Emergency Preparedness Checklist</h2>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <AlertTriangle className="h-6 w-6 text-red-500 mr-3" />
                  Before You Travel - Verify These Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {emergencyChecklist.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <input type="checkbox" className="rounded border-gray-300" />
                      <label className="text-gray-700">{item}</label>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Detailed Safety Scenarios */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">Common Scenarios & How to Handle Them</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="lost-passport">
                <AccordionTrigger>What to do if you lose your passport</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-gray-700">
                    <p><strong>Immediate steps:</strong></p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Report the loss to local police and get a police report</li>
                      <li>Contact your embassy or consulate immediately</li>
                      <li>Apply for an emergency travel document</li>
                      <li>Notify your airline if you have upcoming flights</li>
                    </ul>
                    <p><strong>Prevention:</strong> Always carry photocopies of your passport and store digital copies in secure cloud storage.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="feeling-followed">
                <AccordionTrigger>If you feel like you're being followed</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-gray-700">
                    <p><strong>Immediate actions:</strong></p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Change direction and see if the person follows</li>
                      <li>Go to a crowded, well-lit public place</li>
                      <li>Enter a store, restaurant, or other business</li>
                      <li>Call someone and speak loudly about where you are</li>
                      <li>If the threat persists, contact local authorities</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="medical-emergency">
                <AccordionTrigger>Handling a medical emergency abroad</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-gray-700">
                    <p><strong>Steps to take:</strong></p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Call local emergency services immediately</li>
                      <li>Contact your travel insurance provider</li>
                      <li>Reach out to your embassy if needed</li>
                      <li>Have your medical information and insurance details ready</li>
                      <li>Contact your emergency contacts back home</li>
                    </ul>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="unsafe-accommodation">
                <AccordionTrigger>Dealing with unsafe accommodation</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-3 text-gray-700">
                    <p><strong>Warning signs:</strong></p>
                    <ul className="list-disc list-inside space-y-1 ml-4">
                      <li>Broken locks or poor security</li>
                      <li>Uncomfortable behavior from staff</li>
                      <li>Other guests reporting safety issues</li>
                      <li>Location feels unsafe or isolated</li>
                    </ul>
                    <p><strong>Action plan:</strong> Trust your instincts and leave immediately. Book alternative accommodation and report issues to booking platforms.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-primary py-16 px-4 sm:px-6 lg:px-8 text-white">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Want Personalized Safety Guidance?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Get customized safety recommendations based on your destination, travel style, and personal preferences.
            </p>
            <Link to="/auth?tab=signup">
              <Button size="lg" variant="secondary" className="px-8 py-6 h-auto text-lg">
                Start Free Safety Analysis
              </Button>
            </Link>
          </div>
        </section>
      </main>
      
      <LandingFooter />
    </div>
  );
};

export default SafetyTips;
