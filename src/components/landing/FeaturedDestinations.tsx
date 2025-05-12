
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function FeaturedDestinations() {
  const destinations = [
    {
      name: "Barcelona, Spain",
      image: "https://source.unsplash.com/photo-1523712999610-f77fbcfc3843",
      score: 92,
      description: "Vibrant city with excellent public transportation and walkable neighborhoods."
    },
    {
      name: "Kyoto, Japan",
      image: "https://source.unsplash.com/photo-1426604966848-d7adac402bff",
      score: 96,
      description: "One of the safest cities worldwide with reliable infrastructure and low crime rates."
    },
    {
      name: "Melbourne, Australia",
      image: "https://source.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
      score: 90,
      description: "Culturally diverse city with good safety record and excellent healthcare access."
    },
    {
      name: "Copenhagen, Denmark",
      image: "https://source.unsplash.com/photo-1500375592092-40eb2168fd21",
      score: 98,
      description: "Bike-friendly city with strong safety measures and woman-friendly atmosphere."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-montserrat text-3xl md:text-4xl font-bold mb-6">Featured Destinations</h2>
          <p className="text-lg text-gray-700">
            Explore top-rated destinations with excellent safety scores for solo female travelers
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${destination.image})` }}></div>
                <div className="absolute top-3 right-3">
                  <Badge className="bg-primary hover:bg-primary text-white font-semibold px-2 py-1 rounded-md">
                    Safety Score: {destination.score}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-4">
                <h3 className="font-montserrat text-lg font-bold mb-2">{destination.name}</h3>
                <p className="text-sm text-gray-600">{destination.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button className="bg-primary hover:bg-primary/90 text-white">
            View All Destinations
          </Button>
        </div>
      </div>
    </section>
  );
}
