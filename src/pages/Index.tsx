
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { LandingHero } from "@/components/landing/LandingHero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { FeaturedDestinations } from "@/components/landing/FeaturedDestinations";
import { Testimonials } from "@/components/landing/Testimonials";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow">
        <LandingHero />
        <HowItWorks />
        <FeaturedDestinations />
        <Testimonials />
        
        <section className="bg-primary/5 py-16 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold font-montserrat mb-6">Ready to Travel with Confidence?</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-700 mb-8">
            Join thousands of women exploring the world safely with personalized insights and recommendations.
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

export default Index;
