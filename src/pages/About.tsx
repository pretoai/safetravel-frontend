
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold font-montserrat mb-6">About Preto.ai</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Empowering women to travel the world safely with AI-powered insights and a supportive community.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold font-montserrat mb-6">Our Mission</h2>
                <p className="text-lg text-gray-700 mb-6">
                  At Preto.ai, we believe every woman should have the freedom to explore the world safely and confidently. 
                  Our platform combines cutting-edge AI technology with real-world safety insights to provide personalized 
                  travel recommendations and safety guidance.
                </p>
                <p className="text-lg text-gray-700">
                  We're building a global community where women support each other's travel dreams while prioritizing safety and empowerment.
                </p>
              </div>
              <div className="bg-gray-100 rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4">Why We Started</h3>
                <p className="text-gray-700">
                  Founded by female travelers who experienced firsthand the challenges of finding reliable safety information, 
                  Preto.ai was born from the need for a trusted platform that understands the unique concerns of women travelers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold font-montserrat text-center mb-12">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">S</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Safety First</h3>
                <p className="text-gray-700">
                  Every feature and recommendation is designed with women's safety as the top priority.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">C</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Community</h3>
                <p className="text-gray-700">
                  Building a supportive network where women share experiences and support each other.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-primary rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">E</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Empowerment</h3>
                <p className="text-gray-700">
                  Giving women the confidence and tools they need to explore the world on their terms.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-montserrat mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Join thousands of women who are exploring the world safely with Preto.ai.
          </p>
          <Link to="/auth?tab=signup">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 h-auto text-lg">
              Get Started Today
            </Button>
          </Link>
        </section>
      </main>
      
      <LandingFooter />
    </div>
  );
};

export default About;
