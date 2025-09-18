import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Heart, ArrowRight, Star } from "lucide-react";
import legacySkates from "@/assets/legacy-skates.jpg";

const LegacyGear = () => {
  const legacyItems = [
    {
      id: 1,
      name: "Vintage Speed Classics",
      story: "Professional competition skates with racing heritage",
      price: "KES 8,500",
      originalPrice: "KES 15,000",
      condition: "Excellent",
      year: "2019",
    },
    {
      id: 2,
      name: "Retro Recreational Blades",
      story: "Perfect starter skates with timeless design",
      price: "KES 3,200",
      originalPrice: "KES 6,000",
      condition: "Very Good",
      year: "2020",
    },
    {
      id: 3,
      name: "Championship Chess Set",
      story: "Tournament-used wooden set with history",
      price: "KES 2,800",
      originalPrice: "KES 5,500",
      condition: "Good",
      year: "2018",
    },
  ];

  return (
    <section className="py-16 bg-muted/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Heart className="h-6 w-6 text-accent" />
              <Badge variant="secondary" className="text-accent">Legacy Gear</Badge>
            </div>
            
            <h2 className="text-4xl font-bold">
              Every Piece Has a Story
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our Legacy Gear collection features carefully selected pre-owned items that have 
              served their previous owners well. Each piece is inspected, refurbished when needed, 
              and comes with its own unique story.
            </p>

            <div className="space-y-4">
              {legacyItems.map((item) => (
                <Card key={item.id} className="group hover:shadow-md transition-all duration-300">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <h4 className="font-semibold group-hover:text-primary transition-colors">
                          {item.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {item.story}
                        </p>
                        <div className="flex items-center gap-4 text-xs">
                          <span className="flex items-center gap-1">
                            <Star className="h-3 w-3" />
                            {item.condition}
                          </span>
                          <span>Year: {item.year}</span>
                        </div>
                      </div>
                      <div className="text-right space-y-1">
                        <div className="font-bold">{item.price}</div>
                        <div className="text-xs text-muted-foreground line-through">
                          {item.originalPrice}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="pt-4">
              <Button asChild variant="outline" size="lg" className="group">
                <Link to="/shop?category=legacy">
                  Explore Legacy Collection
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-elegant">
              <img 
                src={legacySkates}
                alt="Legacy Gear Collection"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-4">
                  <h3 className="font-bold text-lg mb-2">Quality Guaranteed</h3>
                  <p className="text-sm text-white/90">
                    Every legacy item is thoroughly inspected and comes with our quality guarantee.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground rounded-full p-3 shadow-lg">
              <Heart className="h-6 w-6" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-primary text-primary-foreground rounded-full p-3 shadow-lg">
              <span className="text-sm font-bold">50%+ OFF</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegacyGear;