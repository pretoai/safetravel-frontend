
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Mail, Phone, MapPin, MessageSquare, Shield, Users } from "lucide-react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";
import { toast } from "@/hooks/use-toast";

const ContactUs = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
  };

  const contactMethods = [
    {
      icon: Mail,
      title: "Email Support",
      description: "Get help via email",
      contact: "support@preto.ai",
      hours: "24/7 response within 4 hours"
    },
    {
      icon: Phone,
      title: "Emergency Hotline",
      description: "24/7 emergency assistance",
      contact: "+1 (555) 911-SAFE",
      hours: "Available 24/7"
    },
    {
      icon: MessageSquare,
      title: "Live Chat",
      description: "Chat with our support team",
      contact: "Available in app",
      hours: "9 AM - 6 PM EST"
    }
  ];

  const supportCategories = [
    {
      icon: Shield,
      title: "Safety & Security",
      description: "Issues with safety features, emergency alerts, or security concerns"
    },
    {
      icon: Users,
      title: "Account & Profile",
      description: "Login issues, profile setup, subscription, or billing questions"
    },
    {
      icon: MapPin,
      title: "Travel Planning",
      description: "Trip planning tools, destination information, or itinerary help"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold font-montserrat mb-6">Contact Us</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We're here to help you travel safely and confidently. Reach out to us anytime for support, questions, or feedback.
            </p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">Get in Touch</h2>
            <div className="grid md:grid-cols-3 gap-8 mb-16">
              {contactMethods.map((method, index) => (
                <Card key={index} className="text-center hover:shadow-md transition-shadow">
                  <CardHeader>
                    <method.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                    <CardTitle>{method.title}</CardTitle>
                    <CardDescription>{method.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="font-semibold text-lg mb-2">{method.contact}</p>
                    <p className="text-sm text-gray-600">{method.hours}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Support Categories */}
        <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">How Can We Help?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {supportCategories.map((category, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <category.icon className="h-8 w-8 text-primary mb-3" />
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto max-w-4xl">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold font-montserrat mb-6">Send Us a Message</h2>
                <p className="text-gray-700 mb-8">
                  Fill out the form below and we'll get back to you as soon as possible. 
                  For urgent safety concerns, please use our emergency hotline.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center">
                    <MapPin className="h-5 w-5 text-primary mr-3" />
                    <div>
                      <p className="font-semibold">Office Address</p>
                      <p className="text-gray-600">123 Safety Street, Security City, SC 12345</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail className="h-5 w-5 text-primary mr-3" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-gray-600">hello@preto.ai</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Phone className="h-5 w-5 text-primary mr-3" />
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-gray-600">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Contact Form</CardTitle>
                  <CardDescription>We'll respond within 24 hours</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" placeholder="Your first name" required />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" placeholder="Your last name" required />
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" placeholder="your.email@example.com" required />
                    </div>
                    
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="safety">Safety & Security</SelectItem>
                          <SelectItem value="account">Account & Profile</SelectItem>
                          <SelectItem value="travel">Travel Planning</SelectItem>
                          <SelectItem value="billing">Billing & Subscription</SelectItem>
                          <SelectItem value="technical">Technical Support</SelectItem>
                          <SelectItem value="feedback">Feedback & Suggestions</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="Brief description of your inquiry" required />
                    </div>
                    
                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea 
                        id="message" 
                        placeholder="Please provide details about your question or concern..."
                        className="min-h-[120px]"
                        required 
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Emergency Notice */}
        <section className="bg-red-50 border-l-4 border-red-400 py-8 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="flex items-start">
              <Shield className="h-6 w-6 text-red-600 mt-1 mr-3" />
              <div>
                <h3 className="font-bold text-red-800 text-lg mb-2">Emergency Situations</h3>
                <p className="text-red-700 mb-4">
                  If you're in immediate danger or experiencing a safety emergency while traveling, 
                  contact local emergency services first (911, 112, etc.), then use our emergency features in the app.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="destructive" size="sm">
                    Emergency Hotline: +1 (555) 911-SAFE
                  </Button>
                  <Button variant="outline" size="sm">
                    Access Emergency Features in App
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <LandingFooter />
    </div>
  );
};

export default ContactUs;
