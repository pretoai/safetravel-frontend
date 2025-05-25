
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const Blog = () => {
  const blogPosts = [
    {
      title: "10 Essential Safety Tips for Solo Female Travelers",
      excerpt: "Discover practical safety strategies that every woman should know before embarking on solo adventures.",
      category: "Safety Tips",
      date: "December 15, 2024",
      author: "Sarah Johnson",
      readTime: "5 min read",
      featured: true
    },
    {
      title: "Cultural Etiquette Guide: Traveling Respectfully in Southeast Asia",
      excerpt: "Learn about local customs and cultural norms to ensure respectful and enriching travel experiences.",
      category: "Cultural Guides",
      date: "December 10, 2024",
      author: "Maria Chen",
      readTime: "8 min read",
      featured: false
    },
    {
      title: "Building Your Travel Safety Network: A Complete Guide",
      excerpt: "How to create and maintain a reliable safety network for your travels, both digital and personal.",
      category: "Safety Tips",
      date: "December 5, 2024",
      author: "Emily Rodriguez",
      readTime: "6 min read",
      featured: false
    },
    {
      title: "Emergency Preparedness: What Every Traveler Should Know",
      excerpt: "Essential emergency planning tips and resources to keep you safe during unexpected situations.",
      category: "Emergency Prep",
      date: "November 28, 2024",
      author: "Lisa Thompson",
      readTime: "7 min read",
      featured: false
    },
    {
      title: "Destination Spotlight: Safe Neighborhoods in Barcelona",
      excerpt: "A detailed guide to the safest areas to stay and explore in Barcelona, with local insights.",
      category: "Destinations",
      date: "November 22, 2024",
      author: "Ana Martinez",
      readTime: "10 min read",
      featured: false
    },
    {
      title: "Travel Technology: Apps That Keep You Safe",
      excerpt: "Review of the best travel safety apps and how to use technology to enhance your travel security.",
      category: "Technology",
      date: "November 15, 2024",
      author: "Tech Team",
      readTime: "4 min read",
      featured: false
    }
  ];

  const categories = ["All", "Safety Tips", "Cultural Guides", "Destinations", "Emergency Prep", "Technology"];

  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold font-montserrat mb-6">Travel Safely Blog</h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Expert insights, safety tips, and inspiring stories from women travelers around the world.
            </p>
          </div>
        </section>

        {/* Categories Filter */}
        <section className="py-8 px-4 sm:px-6 lg:px-8 border-b">
          <div className="container mx-auto">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Badge 
                  key={category}
                  variant={category === "All" ? "default" : "outline"}
                  className="cursor-pointer hover:bg-primary hover:text-white transition-colors"
                >
                  {category}
                </Badge>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <h2 className="text-2xl font-bold mb-8">Featured Article</h2>
            {blogPosts.filter(post => post.featured).map((post, index) => (
              <Card key={index} className="mb-8 overflow-hidden">
                <div className="md:flex">
                  <div className="md:w-1/3 bg-gray-200 h-64 md:h-auto"></div>
                  <div className="md:w-2/3">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge>{post.category}</Badge>
                        <span className="text-sm text-gray-500">Featured</span>
                      </div>
                      <CardTitle className="text-2xl">{post.title}</CardTitle>
                      <CardDescription className="text-lg">{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {post.date}
                        </div>
                        <span>{post.readTime}</span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="group">
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardFooter>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
          <div className="container mx-auto">
            <h2 className="text-2xl font-bold mb-8">Recent Articles</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.filter(post => !post.featured).map((post, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <div className="h-48 bg-gray-200 rounded-t-lg"></div>
                  <CardHeader>
                    <Badge className="w-fit">{post.category}</Badge>
                    <CardTitle className="text-xl">{post.title}</CardTitle>
                    <CardDescription>{post.excerpt}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        {post.author}
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {post.date}
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 mt-2">{post.readTime}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" size="sm" className="group">
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-primary text-white">
          <div className="container mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Stay Updated</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Get the latest safety tips, travel guides, and destination insights delivered to your inbox.
            </p>
            <div className="flex max-w-md mx-auto gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-2 rounded-lg text-gray-900"
              />
              <Button variant="secondary">Subscribe</Button>
            </div>
          </div>
        </section>
      </main>
      
      <LandingFooter />
    </div>
  );
};

export default Blog;
