import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { productsApi } from "@/lib/database";
import { Product } from "@/lib/supabase";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

// Fallback images for when no products exist
import speedSkates from "@/assets/speed-skates.jpg";
import triSkates from "@/assets/tri-skates.jpg";
import foldableChess from "@/assets/foldable-chess.jpg";
import kidsSkates from "@/assets/kids-skates.jpg";

const NewArrivalsSupabase = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Default items to show when there are no database products yet
  const defaultNewProducts = [
    {
      id: 1,
      name: "Pro Speed Inline Skates",
      category: "Speed Skates",
      price: 22500,
      original_price: 25000,
      image_url: speedSkates,
      rating: 4.8,
      is_new: true,
      in_stock: true,
      description: "Professional speed skating equipment",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: 2,
      name: "Pink Tri-Wheel Skates",
      category: "Tri Skates",
      price: 12500,
      image_url: triSkates,
      rating: 4.6,
      is_new: true,
      in_stock: true,
      description: "Stylish tri-wheel skating solution",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: 3,
      name: "Foldable Chess Set",
      category: "Chess Sets",
      price: 2500,
      image_url: foldableChess,
      rating: 4.9,
      is_new: true,
      in_stock: true,
      description: "Portable chess gaming experience",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    {
      id: 4,
      name: "Kids Adjustable Skates",
      category: "Recreational",
      price: 5500,
      image_url: kidsSkates,
      rating: 4.7,
      is_new: true,
      in_stock: true,
      description: "Growing with your child",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ];

  const categoriesMap: Record<string, string> = {
    "speed-skates": "Speed Skates",
    "tri-skates": "Tri Skates",
    recreational: "Recreational",
    "chess-boards": "Chess Boards",
    "chess-apparel": "Chess Apparel",
    accessories: "Accessories",
    legacy: "Legacy Gear",
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const newArrivals = await productsApi.getNewArrivals();
        if (newArrivals.length > 0) {
          setProducts(newArrivals);
        } else {
          // If no products in database, use defaults
          setProducts(defaultNewProducts);
        }
      } catch (error: any) {
        console.error('Failed to load new arrivals:', error);
        // Use defaults on error
        setProducts(defaultNewProducts);
        toast({
          title: "Info",
          description: "Using sample products. Add real products via admin panel.",
        });
      } finally {
        setLoading(false);
      }
    };

    loadProducts();

    // Set up real-time subscription
    const channel = supabase
      .channel('products-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'products'
        },
        () => {
          loadProducts(); // Reload products when any change occurs
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [toast]);

  const formatProduct = (product: Product) => ({
    ...product,
    category: categoriesMap[product.category] || product.category,
    formattedPrice: `KES ${product.price.toLocaleString()}`,
    formattedOriginalPrice: product.original_price 
      ? `KES ${product.original_price.toLocaleString()}` 
      : undefined,
  });

  if (loading) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <p>Loading new arrivals...</p>
          </div>
        </div>
      </section>
    );
  }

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
          {products.map((product) => {
            const formattedProduct = formatProduct(product);
            return (
              <Card key={product.id} className="group hover:shadow-elegant transition-all duration-300 hover:scale-105">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img 
                      src={formattedProduct.image_url} 
                      alt={formattedProduct.name}
                      loading="lazy"
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {formattedProduct.is_new && (
                      <Badge className="absolute top-2 left-2 bg-accent">NEW</Badge>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                  </div>
                  
                  <div className="p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">
                        {formattedProduct.category}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs text-muted-foreground">{formattedProduct.rating}</span>
                      </div>
                    </div>
                    
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {formattedProduct.name}
                    </h3>
                    
                    <div className="flex items-center justify-between">
                      <div className="space-x-2">
                        <span className="font-bold text-lg">{formattedProduct.formattedPrice}</span>
                        {formattedProduct.formattedOriginalPrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            {formattedProduct.formattedOriginalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-green-600 font-medium">
                        {formattedProduct.in_stock ? "In Stock" : "Out of Stock"}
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
            );
          })}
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

export default NewArrivalsSupabase;