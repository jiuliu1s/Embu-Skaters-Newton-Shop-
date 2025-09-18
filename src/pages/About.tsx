import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Heart, Target, Users, Award, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import ownerPortrait from "@/assets/owner-portrait.jpg";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion for Excellence",
      description: "We're driven by genuine love for skating and chess, ensuring every product meets our high standards."
    },
    {
      icon: Target,
      title: "Quality First",
      description: "From speed boots to chess sets, we curate only the finest gear that performs when it matters."
    },
    {
      icon: Users,
      title: "Community Building",
      description: "More than a store, we're building a vibrant community of skaters and chess enthusiasts in Embu."
    },
    {
      icon: Award,
      title: "Expert Guidance",
      description: "Our knowledge comes from experience. We help you find the perfect gear for your journey."
    }
  ];

  const milestones = [
    { year: "2022", event: "Newton's Roll & Strategy founded in Embu" },
    { year: "2023", event: "Launched first community skating event" },
    { year: "2023", event: "Introduced Legacy Gear program" },
    { year: "2024", event: "Expanded to online store with nationwide shipping" },
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Badge variant="secondary" className="mb-4">Our Story</Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">Where Motion Meets Mind</h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Newton's Roll & Strategy isn't just a store—it's where two worlds collide. 
                The high-energy rush of inline skating meets the thoughtful strategy of chess, 
                creating a unique space for enthusiasts of both disciplines.
              </p>
            </div>
          </div>
        </section>

        {/* Newton's Story */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Meet Newton</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    Newton's journey began with a simple observation: both skating and chess require 
                    dedication, strategy, and continuous improvement. As a passionate practitioner of both, 
                    he saw an opportunity to create something unique in Embu.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    "I wanted to create a space where the physical and mental could coexist," Newton explains. 
                    "Whether you're perfecting your crossover technique or mastering the Queen's Gambit, 
                    both require patience, practice, and the right equipment."
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Today, Newton's Roll & Strategy serves both communities with equal passion, 
                    offering premium gear and expert advice to help every customer reach their potential.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild variant="default" size="lg">
                    <Link to="/shop">
                      Shop Our Collection
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link to="/contact">Contact Newton</Link>
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="relative overflow-hidden rounded-2xl shadow-elegant">
                  <img 
                    src={ownerPortrait}
                    alt="Owner - Founder of Embu Skaters"
                    className="w-full h-[600px] object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                      <h3 className="font-bold text-lg mb-1">Embu Skaters Owner</h3>
                      <p className="text-sm text-white/90">
                        Founder & Gear Specialist
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                These core principles guide everything we do, from product selection to customer service.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <Card key={index} className="text-center hover:shadow-elegant transition-all duration-300 hover:scale-105">
                  <CardContent className="p-6">
                    <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Our Journey */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Journey</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From a local passion project to Embu's premier destination for skating and chess gear.
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-6">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-center gap-6 group">
                    <div className="bg-primary text-primary-foreground rounded-full w-12 h-12 flex items-center justify-center font-bold text-sm flex-shrink-0 group-hover:scale-110 transition-transform">
                      {milestone.year}
                    </div>
                    <div className="flex-1 p-4 bg-muted/30 rounded-lg group-hover:bg-muted/50 transition-colors">
                      <p className="font-medium">{milestone.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 bg-navy text-navy-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Join Our Community</h2>
            <p className="text-lg text-navy-foreground/90 max-w-2xl mx-auto mb-8">
              Whether you're taking your first strides on skates or planning your next chess strategy, 
              we're here to support your journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="secondary" size="lg">
                <Link to="/shop">Start Shopping</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-navy-foreground text-navy-foreground hover:bg-navy-foreground hover:text-navy">
                <Link to="/contact">Visit Our Store</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;