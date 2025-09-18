import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import speedSkates from "@/assets/speed-skates.jpg";
import triSkates from "@/assets/tri-skates.jpg";
import foldableChess from "@/assets/foldable-chess.jpg";
import kidsSkates from "@/assets/kids-skates.jpg";
import { useEffect, useState } from "react";

const NewArrivals = () => {
  // Default items to show when there are no admin-added products yet
  const defaultNewProducts = [
    {
      id: 1,
      name: "Pro Speed Inline Skates",
      category: "Speed Skates",
      price: "KES 22,500",
      originalPrice: "KES 25,000",
      image: speedSkates,
      rating: 4.8,
      isNew: true,
      inStock: true,
    },
    {
      id: 2,
      name: "Pink Tri-Wheel Skates",
      category: "Tri Skates",
      price: "KES 12,500",
      image: triSkates,
      rating: 4.6,
      isNew: true,
      inStock: true,
    },
    {
      id: 3,
      name: "Foldable Chess Set",
      category: "Chess Sets",
      price: "KES 2,500",
      image: foldableChess,
      rating: 4.9,
      isNew: true,
      inStock: true,
    },
    {
      id: 4,
      name: "Kids Adjustable Skates",
      category: "Recreational",
      price: "KES 5,500",
      image: kidsSkates,
      rating: 4.7,
      isNew: true,
      inStock: true,
    },
  ];

  // Attempt to read admin-added products from localStorage and show up to 4 newest
  const categoriesMap: Record<string, string> = {
    "speed-skates": "Speed Skates",
    "tri-skates": "Tri Skates",
    recreational: "Recreational",
    "chess-boards": "Chess Boards",
    "chess-apparel": "Chess Apparel",
    accessories: "Accessories",
    legacy: "Legacy Gear",
  };

  const [displayProducts, setDisplayProducts] = useState(defaultNewProducts);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("embu-skaters-products");
      if (saved) {
        const parsed: any[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const newest = [...parsed]
            .sort((a, b) => (b?.id ?? 0) - (a?.id ?? 0))
            .slice(0, 4)
            .map((p) => ({
              id: p.id,
              name: p.name,
              category: categoriesMap[p.category] || p.category || "",
              price: `KES ${Number(p.price).toLocaleString()}`,
              originalPrice: p.originalPrice ? `KES ${Number(p.originalPrice).toLocaleString()}` : undefined,
              image: p.image,
              rating: typeof p.rating === "number" ? p.rating : 4.5,
              isNew: !!p.isNew,
              inStock: p.inStock !== false,
            }));
          setDisplayProducts(newest);
        }
      }
    } catch (e) {
      // Fail silently and keep defaults
    }
  }, []);

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">New Arrivals</Badge>
          <h2 className="text-4xl font-bold mb-4">Fresh Gear Just In</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the latest additions to our collection. From cutting-edge skating technology 
            to elegant chess sets, find your next favorite gear.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {displayProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-elegant transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  {product.isNew && (
                    <Badge className="absolute top-2 left-2 bg-accent">NEW</Badge>
                  )}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {product.category}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-muted-foreground">{product.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-x-2">
                      <span className="font-bold text-lg">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-green-600 font-medium">
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                  
                  <Button className="w-full" variant="outline">
                    <Link to="/shop">
                      View Details
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="default" size="lg">
            <Link to="/shop">
              View All Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;