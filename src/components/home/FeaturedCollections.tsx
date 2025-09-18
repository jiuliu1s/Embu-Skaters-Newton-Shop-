import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Crown } from "lucide-react";
import chessImage from "@/assets/chess-featured.jpg";

const FeaturedCollections = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Featured Collections</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our curated collections of bestselling skating gear and premium chess sets.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Skating Collection */}
          <Card className="group overflow-hidden hover:shadow-primary transition-all duration-500 hover:scale-105">
            <CardContent className="p-0">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src="/lovable-uploads/848031fa-5575-46ac-8dce-26d65a0dc1dc.png"
                  alt="Bestselling Skating Gear"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium uppercase tracking-wide">High Performance</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Bestselling Skating Gear</h3>
                  <p className="text-white/90 mb-4">
                    From speed boots to recreational skates, discover our most popular inline skating equipment.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="font-medium">Starting from KES 4,500</span>
                    </div>
                    <Button variant="hero" size="sm">
                      <Link to="/shop?category=skates" className="flex items-center">
                        Shop Skates
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Chess Collection */}
          <Card className="group overflow-hidden hover:shadow-elegant transition-all duration-500 hover:scale-105">
            <CardContent className="p-0">
              <div className="relative h-80 overflow-hidden">
                <img 
                  src={chessImage}
                  alt="Premium Chess Sets"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="h-5 w-5 text-yellow-400" />
                    <span className="text-sm font-medium uppercase tracking-wide">Premium Quality</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Premium Chess Sets</h3>
                  <p className="text-white/90 mb-4">
                    Elevate your strategic thinking with our handcrafted chess sets and accessories.
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="text-sm">
                      <span className="font-medium">Starting from KES 1,500</span>
                    </div>
                    <Button variant="navy" size="sm">
                      <Link to="/shop?category=chess" className="flex items-center">
                        Shop Chess
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-8 border-t">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">15+</div>
            <div className="text-muted-foreground">Skate Brands</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">25+</div>
            <div className="text-muted-foreground">Chess Varieties</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">2</div>
            <div className="text-muted-foreground">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">100%</div>
            <div className="text-muted-foreground">Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollections;