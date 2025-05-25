
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Check, MapPin, Shield, Clock, Star } from "lucide-react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const Pricing = () => {
  const destinationTiers = [
    {
      name: "Emerging Cities",
      price: "$13.99",
      duration: "45 days access",
      description: "Growing destinations with essential safety coverage",
      subtitle: "Great for adventurous travelers exploring up-and-coming cities.",
      features: [
        "Basic neighborhood safety insights",
        "5+ verified accommodations",
        "3+ safe activities & attractions",
        "Essential transportation info",
        "Emergency contacts"
      ],
      popular: false
    },
    {
      name: "Standard Cities",
      price: "$18.99",
      duration: "45 days access",
      description: "Austin • Denver • Portland • Nashville • Boston • Seattle",
      subtitle: "Ideal for exploring popular destinations with solid safety coverage.",
      features: [
        "Neighborhood safety scores & interactive maps",
        "8+ verified safe accommodations",
        "4+ vetted activities & attractions",
        "Transportation safety overview",
        "Emergency services & contacts",
        "Safety alerts & updates"
      ],
      popular: false
    },
    {
      name: "Premium Cities",
      price: "$24.99",
      duration: "45 days access",
      description: "New York • San Francisco • Chicago",
      subtitle: "Perfect for first-time visitors to major metropolitan areas where safety knowledge is crucial.",
      features: [
        "Comprehensive neighborhood safety maps with day/night ratings",
        "10+ verified safe accommodations",
        "5+ vetted activities & attractions",
        "Public transportation safety guides",
        "Emergency services & contacts",
        "Real-time safety alerts"
      ],
      popular: false
    }
  ];

  const specializedPacks = [
    {
      name: "Accommodation Safety Deep Dive",
      price: "$9.99",
      icon: "🏨",
      features: [
        "50+ hotels, hostels & Airbnbs analyzed",
        "Building security features breakdown",
        "Safe walking routes to attractions",
        "Neighborhood safety for each location",
        "Accommodation safety checklist"
      ]
    },
    {
      name: "Dining & Nightlife Safety",
      price: "$8.99",
      icon: "🍽️",
      features: [
        "30+ safe restaurants & cafes",
        "15+ vetted nightlife venues",
        "Late-night transportation options",
        "Time-based safety recommendations",
        "Cultural dining etiquette"
      ]
    },
    {
      name: "Transportation Mastery",
      price: "$7.99",
      icon: "🚊",
      features: [
        "Every transit option safety-rated",
        "Rideshare & taxi reliability scores",
        "Route-specific safety by time of day",
        "Airport/station navigation",
        "Alternative transport options"
      ]
    },
    {
      name: "Adventure Activities",
      price: "$10.99",
      icon: "🎒",
      features: [
        "20+ outdoor activities assessed",
        "Verified tour operators & guides",
        "Off-the-beaten-path safety intel",
        "Weather & seasonal considerations",
        "Emergency protocols for activities"
      ]
    },
    {
      name: "Shopping & Local Life",
      price: "$6.99",
      icon: "🛍️",
      features: [
        "Shopping district safety profiles",
        "Market & mall assessments",
        "Scam awareness & prevention",
        "Safe ATM locations",
        "Local customs & bargaining tips"
      ]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold font-montserrat mb-6">Get Safe. Travel Confidently. Explore Fearlessly.</h1>
            <p className="text-xl text-gray-700 max-w-4xl mx-auto">
              Choose the safety intelligence that matches your travel style. Every destination unlock includes 45 days of access with the latest safety insights from women travelers, for women travelers.
            </p>
          </div>
        </section>

        {/* Destination Access Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-montserrat mb-4 flex items-center justify-center gap-2">
                <MapPin className="text-primary" />
                Destination Access
              </h2>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {destinationTiers.map((tier, index) => (
                <Card key={index} className="relative hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                    <div className="mt-4">
                      <span className="text-3xl font-bold text-primary">{tier.price}</span>
                      <span className="text-gray-600 ml-2">• {tier.duration}</span>
                    </div>
                    <CardDescription className="text-sm font-medium text-gray-800 mt-2">
                      {tier.description}
                    </CardDescription>
                    <p className="text-sm text-gray-600 mt-2">{tier.subtitle}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <h4 className="font-semibold mb-3">What's Included:</h4>
                      <ul className="space-y-2">
                        {tier.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start">
                            <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Link to="/auth?tab=signup" className="w-full">
                      <Button className="w-full">Choose This Destination</Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Complete City Experience */}
        <section className="bg-gradient-to-r from-primary/10 to-primary/5 py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <Card className="max-w-4xl mx-auto border-primary shadow-xl relative">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white px-6 py-1">
                🔥 Most Popular • Best Value
              </Badge>
              <CardHeader className="text-center pt-8">
                <CardTitle className="text-3xl font-bold flex items-center justify-center gap-2">
                  <Star className="text-yellow-500" />
                  Complete City Experience
                </CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-primary">$44.99</span>
                  <span className="text-gray-600 ml-2">• 60 days access</span>
                </div>
                <CardDescription className="text-lg mt-2">
                  Everything included + exclusive benefits
                </CardDescription>
                <p className="text-gray-600">For travelers who want comprehensive safety intelligence without limits.</p>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Included:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Full destination access</li>
                      <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />All 5 specialized packs included</li>
                      <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Extended 60-day access (vs. 45 days)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Exclusive Benefits:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Offline access to all content</li>
                      <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />Priority safety updates when conditions change</li>
                      <li className="flex items-center"><Check className="h-4 w-4 text-green-500 mr-2" />24/7 emergency support integration</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link to="/auth?tab=signup" className="w-full">
                  <Button size="lg" className="w-full bg-primary hover:bg-primary/90">
                    Get Complete Experience
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Specialized Safety Packs */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-montserrat mb-4 flex items-center justify-center gap-2">
                🎯 Specialized Safety Packs
              </h2>
              <p className="text-lg text-gray-700">Add these to any destination for deeper, specialized insights</p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {specializedPacks.map((pack, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <span className="text-2xl">{pack.icon}</span>
                      {pack.name}
                    </CardTitle>
                    <div className="text-xl font-bold text-primary">{pack.price}</div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {pack.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start">
                          <Check className="h-4 w-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link to="/auth?tab=signup" className="w-full">
                      <Button variant="outline" className="w-full">Add Pack</Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">Why Preto.ai vs. Other Travel Apps?</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-red-200 bg-red-50">
                <CardHeader>
                  <CardTitle className="text-red-800">Other Travel Apps</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-red-700">❌ Generic safety info for everyone</p>
                  <p className="text-red-700">❌ Outdated user reviews</p>
                  <p className="text-red-700">❌ Basic location pins</p>
                  <p className="text-red-700">❌ One-size-fits-all recommendations</p>
                  <p className="text-red-700">❌ No emergency integration</p>
                </CardContent>
              </Card>
              
              <Card className="border-green-200 bg-green-50">
                <CardHeader>
                  <CardTitle className="text-green-800">Preto.ai</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-green-700">✅ Female-specific safety intelligence</p>
                  <p className="text-green-700">✅ Real-time verified updates</p>
                  <p className="text-green-700">✅ Neighborhood-level safety scoring</p>
                  <p className="text-green-700">✅ Personalized by travel style & experience</p>
                  <p className="text-green-700">✅ Direct emergency service connections</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How to Choose Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">💡 How to Choose</h2>
            <div className="space-y-4">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <p className="text-lg"><strong>First time in a major city?</strong> → Premium City + Accommodation Pack</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <p className="text-lg"><strong>Business traveler?</strong> → Standard City + Transportation Pack</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <p className="text-lg"><strong>Adventure seeker?</strong> → Any City + Adventure Activities Pack</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <p className="text-lg"><strong>Nightlife explorer?</strong> → Any City + Dining & Nightlife Pack</p>
              </div>
              <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-6 rounded-lg border-primary border">
                <p className="text-lg"><strong>Want everything?</strong> → Complete City Experience ⭐</p>
              </div>
            </div>
          </div>
        </section>

        {/* Safety Guarantee */}
        <section className="bg-primary/5 py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold font-montserrat mb-6 flex items-center justify-center gap-2">
              <Shield className="text-primary" />
              Safety Guarantee
            </h2>
            <p className="text-lg text-gray-700">
              Your safety is our priority. If you encounter a safety issue at any of our verified locations, 
              we'll work with you to resolve it and improve our data for future travelers.
            </p>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-montserrat mb-6">🚀 Start Exploring Safely</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Choose your destination and travel with confidence. Join 10,000+ women who trust Preto.ai for safer solo adventures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/search">
              <Button size="lg" variant="outline" className="px-8 py-6 h-auto text-lg">
                Browse Destinations
              </Button>
            </Link>
            <Link to="/auth?tab=signup">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 h-auto text-lg">
                Complete City Experience
              </Button>
            </Link>
          </div>
          
          <div className="mt-8 text-gray-600">
            <p className="flex items-center justify-center gap-4 text-sm">
              <span>💳 Secure payment</span>
              <span>📱 Instant access</span>
              <span>🔄 No recurring charges</span>
            </p>
            <p className="mt-2 text-sm">
              Questions? Our safety experts are here to help: support@preto.ai
            </p>
          </div>
        </section>
      </main>
      
      <LandingFooter />
    </div>
  );
};

export default Pricing;
