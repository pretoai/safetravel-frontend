
import { 
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious
} from "@/components/ui/carousel";

export function Testimonials() {
  const testimonials = [
    {
      quote: "Preto.ai changed how I travel alone. I feel so much more confident knowing the safety details of each neighborhood.",
      name: "Sarah Johnson",
      location: "London, UK",
      image: "https://source.unsplash.com/photo-1649972904349-6e44c42644a7"
    },
    {
      quote: "The detailed safety analysis helped me choose accommodations in areas I would have otherwise avoided due to unfamiliarity.",
      name: "Michelle Rodriguez",
      location: "Toronto, Canada",
      image: "https://source.unsplash.com/photo-1581091226825-a6a2a5aee158"
    },
    {
      quote: "As someone who travels frequently for work, this app has become my essential companion for feeling secure in new cities.",
      name: "Emma Thompson",
      location: "Sydney, Australia",
      image: "https://source.unsplash.com/photo-1649972904349-6e44c42644a7"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-montserrat text-3xl md:text-4xl font-bold mb-6">What Our Users Say</h2>
          <p className="text-lg text-gray-700">
            Hear from women who travel confidently with our safety insights
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="md:basis-1/1 lg:basis-1/1 pl-4">
                  <div className="bg-gray-50 rounded-xl p-6 sm:p-8 shadow-sm">
                    <div className="flex flex-col sm:flex-row gap-6 items-center">
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden flex-shrink-0">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <svg className="h-8 w-8 text-primary/40 mb-4" fill="currentColor" viewBox="0 0 32 32">
                          <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                        </svg>
                        <p className="text-gray-700 italic mb-6">{testimonial.quote}</p>
                        <div>
                          <p className="font-bold text-gray-900">{testimonial.name}</p>
                          <p className="text-gray-500 text-sm">{testimonial.location}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center mt-8">
              <CarouselPrevious className="relative static mr-2" />
              <CarouselNext className="relative static ml-2" />
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
