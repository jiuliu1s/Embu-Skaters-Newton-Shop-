import { useState, useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, Filter, Star, ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import speedSkates from "@/assets/speed-skates.jpg";
import triSkates from "@/assets/tri-skates.jpg";
import foldableChess from "@/assets/foldable-chess.jpg";
import kidsSkates from "@/assets/kids-skates.jpg";

const Shop = () => {
  const { addItem } = useCart();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Pro Speed Inline Skates",
      category: "speed-skates",
      price: 22500,
      originalPrice: 25000,
      image: speedSkates,
      rating: 4.8,
      inStock: true,
      isNew: true,
      description: "Professional speed inline skates for competitive performance and training"
    },
    {
      id: 2,
      name: "Pink Tri-Wheel Skates",
      category: "tri-skates",
      price: 12500,
      image: triSkates,
      rating: 4.6,
      inStock: true,
      isNew: true,
      description: "High-quality tri-wheel skates perfect for intermediate to advanced skaters"
    },
    {
      id: 3,
      name: "Kids Adjustable Skates - Blue",
      category: "recreational",
      price: 5500,
      image: kidsSkates,
      rating: 4.7,
      inStock: true,
      isNew: false,
      description: "Growing feet friendly with adjustable sizing system for kids"
    },
    {
      id: 4,
      name: "Foldable Chess Set",
      category: "chess-boards",
      price: 2500,
      image: foldableChess,
      rating: 4.9,
      inStock: true,
      isNew: false,
      description: "Compact foldable chess set with magnetic pieces, available in green & white, black & white combinations"
    },
    {
      id: 5,
      name: "Skate Protective Gear Set",
      category: "accessories",
      price: 2800,
      image: "/lovable-uploads/4cca761b-c95b-4b89-bbf3-7a865fc3ffe7.png",
      rating: 4.5,
      inStock: true,
      isNew: false,
      description: "Complete protection kit with knee pads, elbow pads, and wrist guards"
    },
    {
      id: 6,
      name: "Recreational Inline Skates",
      category: "recreational",
      price: 4800,
      image: "/lovable-uploads/e377afc2-2a94-4916-8045-73465917d834.png",
      rating: 4.4,
      inStock: true,
      isNew: false,
      description: "Comfortable recreational skates for casual skating and fitness"
    },
  ]);

  // Load products from localStorage on component mount
  useEffect(() => {
    const savedProducts = localStorage.getItem('embu-skaters-products');
    if (savedProducts) {
      const parsedProducts = JSON.parse(savedProducts);
      setProducts(parsedProducts);
    }
  }, []);

  const categories = [
    { value: "all", label: "All Products" },
    { value: "speed-skates", label: "Speed Skates" },
    { value: "tri-skates", label: "Tri Skates" },
    { value: "recreational", label: "Recreational" },
    { value: "chess-boards", label: "Chess Boards" },
    { value: "chess-apparel", label: "Chess Apparel" },
    { value: "accessories", label: "Accessories" },
    { value: "legacy", label: "Legacy Gear" },
  ];

  const sortOptions = [
    { value: "newest", label: "Newest First" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
    { value: "name", label: "Name A-Z" },
  ];

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: categories.find(c => c.value === product.category)?.label || product.category,
    });
    
    toast({
      title: "Added to Cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "rating":
          return b.rating - a.rating;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return b.isNew ? 1 : -1;
      }
    });

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Shop Our Collection</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover premium inline skating gear and chess equipment. Quality products for every skill level.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 p-6 bg-muted/30 rounded-lg">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-full md:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category.value} value={category.value}>
                  {category.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="group hover:shadow-elegant transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 flex gap-2">
                    {product.isNew && (
                      <Badge className="bg-accent">NEW</Badge>
                    )}
                    {product.originalPrice && (
                      <Badge variant="destructive">SALE</Badge>
                    )}
                  </div>
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <Badge variant="secondary" className="text-white bg-black/80">
                        Out of Stock
                      </Badge>
                    </div>
                  )}
                </div>
                
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {categories.find(c => c.value === product.category)?.label}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs text-muted-foreground">{product.rating}</span>
                    </div>
                  </div>
                  
                  <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-x-2">
                      <span className="font-bold text-lg">KES {product.price.toLocaleString()}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">
                          KES {product.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <Button 
                    className="w-full" 
                    variant={product.inStock ? "default" : "secondary"}
                    disabled={!product.inStock}
                    onClick={() => product.inStock && handleAddToCart(product)}
                  >
                    {product.inStock ? (
                      <>
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Add to Cart
                      </>
                    ) : (
                      "Notify When Available"
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Shop;