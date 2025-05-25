
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, Users, MapPin, AlertTriangle, Phone, Heart } from "lucide-react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "AI-Powered Safety Analysis",
      description: "Get real-time safety scores and personalized recommendations based on your destination, travel dates, and personal preferences."
    },
    {
      icon: MapPin,
      title: "Destination Intelligence",
      description: "Access comprehensive safety information, cultural insights, and local tips for thousands of destinations worldwide."
    },
    {
      icon: Users,
      title: "Safety Network",
      description: "Connect with trusted contacts and fellow travelers. Share your location and get automatic safety check-ins."
    },
    {
      icon: AlertTriangle,
      title: "Emergency Features",
      description: "One-tap SOS alerts, emergency contact notifications, and 24/7 support when you need it most."
    },
    {
      icon: Phone,
      title: "Offline Access",
      description: "Download safety information and emergency contacts for offline access when connectivity is limited."
    },
    {
      icon: Heart,
      title: "Community Support",
      description: "Join a supportive community of women travelers sharing experiences, tips, and encouragement."
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold font-montserrat mb-6">Powerful Features for Safe Travel</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Discover all the ways Preto.ai helps you travel confidently with cutting-edge safety technology and community support.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
                  <feature.icon className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-700">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Detailed Features */}
        <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">How It Works</h2>
            <div className="space-y-12">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-bold mb-4">Plan Your Trip</h3>
                  <p className="text-lg text-gray-700 mb-4">
                    Enter your destination and travel dates to get instant safety analysis and personalized recommendations.
                  </p>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Real-time safety scores for neighborhoods</li>
                    <li>• Cultural guidance and local customs</li>
                    <li>• Transportation safety recommendations</li>
                    <li>• Accommodation safety verification</li>
                  </ul>
                </div>
                <div className="bg-primary/10 rounded-lg p-6">
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                    <p className="text-lg font-semibold">Smart Trip Planning</p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="bg-primary/10 rounded-lg p-6 order-2 md:order-1">
                  <div className="text-center">
                    <Shield className="h-16 w-16 text-primary mx-auto mb-4" />
                    <p className="text-lg font-semibold">Stay Protected</p>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <h3 className="text-2xl font-bold mb-4">Travel Safely</h3>
                  <p className="text-lg text-gray-700 mb-4">
                    Stay connected with your safety network and access emergency features whenever needed.
                  </p>
                  <ul className="text-gray-700 space-y-2">
                    <li>• Automatic safety check-ins</li>
                    <li>• Real-time location sharing</li>
                    <li>• One-tap emergency alerts</li>
                    <li>• 24/7 support access</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-montserrat mb-6">Experience the Difference</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of women who trust Preto.ai for safer, more confident travel experiences.
          </p>
          <Link to="/auth?tab=signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 h-auto text-lg">
              Start Your Free Trial
            </Button>
          </Link>
        </section>
      </main>
      
      <LandingFooter />
    </div>
  );
};

export default Features;
