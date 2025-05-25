
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const Pricing = () => {
  const plans = [
    {
      name: "Explorer",
      price: "Free",
      description: "Perfect for occasional travelers",
      features: [
        "Basic safety scores",
        "Community access",
        "Emergency contacts (up to 3)",
        "Basic destination guides",
        "Mobile app access"
      ],
      popular: false
    },
    {
      name: "Adventurer",
      price: "$9.99/month",
      description: "Ideal for regular travelers",
      features: [
        "Advanced safety analysis",
        "Unlimited emergency contacts",
        "Real-time location sharing",
        "Detailed cultural guides",
        "Priority community support",
        "Trip planning tools",
        "Offline access"
      ],
      popular: true
    },
    {
      name: "Explorer Pro",
      price: "$19.99/month",
      description: "For frequent and professional travelers",
      features: [
        "All Adventurer features",
        "24/7 emergency support",
        "Personal safety concierge",
        "Advanced trip collaboration",
        "Custom safety reports",
        "API access",
        "White-label options"
      ],
      popular: false
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold font-montserrat mb-6">Simple, Transparent Pricing</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Choose the plan that fits your travel lifestyle. Start free and upgrade as your adventures grow.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, index) => (
                <Card key={index} className={`relative ${plan.popular ? 'border-primary shadow-lg' : ''}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">
                      Most Popular
                    </Badge>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      {plan.price !== "Free" && <span className="text-gray-600">/month</span>}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center">
                          <Check className="h-5 w-5 text-green-500 mr-3" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Link to="/auth?tab=signup" className="w-full">
                      <Button 
                        className={`w-full ${plan.popular ? 'bg-primary hover:bg-primary/90' : 'variant-outline'}`}
                        variant={plan.popular ? 'default' : 'outline'}
                      >
                        {plan.price === "Free" ? "Get Started Free" : "Start Free Trial"}
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">Frequently Asked Questions</h2>
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-2">Can I switch plans anytime?</h3>
                <p className="text-gray-700">Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Is there a free trial?</h3>
                <p className="text-gray-700">All paid plans come with a 14-day free trial. No credit card required to start.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">What payment methods do you accept?</h3>
                <p className="text-gray-700">We accept all major credit cards, PayPal, and Apple Pay for your convenience.</p>
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Do you offer refunds?</h3>
                <p className="text-gray-700">Yes, we offer a 30-day money-back guarantee if you're not completely satisfied.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-montserrat mb-6">Ready to Travel Safely?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Start your journey with confidence. Join thousands of women exploring the world safely.
          </p>
          <Link to="/auth?tab=signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 h-auto text-lg">
              Start Free Today
            </Button>
          </Link>
        </section>
      </main>
      
      <LandingFooter />
    </div>
  );
};

export default Pricing;
