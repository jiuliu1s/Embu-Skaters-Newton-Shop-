import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { 
  Search, 
  Filter, 
  Grid3X3, 
  List, 
  Star, 
  ShoppingCart,
  ChevronRight,
  SlidersHorizontal
} from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

const Collection = () => {
  const [searchParams] = useSearchParams();
  const collectionType = searchParams.get('type') || 'all';
  const { addItem } = useCart();
  const { toast } = useToast();
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState([0, 30000]);
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);

  const collections = {
    all: { name: "All Products", description: "Discover our complete range of skating and chess equipment" },
    skating: { name: "Skating Collection", description: "Professional inline skating gear for all skill levels" },
    chess: { name: "Chess Collection", description: "Premium chess sets and accessories" },
    'speed-skates': { name: "Speed Skates", description: "High-performance speed skating equipment" },
    'chess-sets': { name: "Chess Sets", description: "Beautiful and functional chess sets" }
  };

  const currentCollection = collections[collectionType as keyof typeof collections] || collections.all;

  const categories = [
    { id: "speed-boots", name: "Speed Boots", count: 8 },
    { id: "tri-skates", name: "Tri Skates", count: 6 },
    { id: "recreational", name: "Recreational", count: 12 },
    { id: "chess-boards", name: "Chess Boards", count: 15 },
    { id: "chess-pieces", name: "Chess Pieces", count: 8 },
    { id: "accessories", name: "Accessories", count: 20 },
  ];

  const sizes = [
    { id: "eu-36-38", name: "EU 36-38", count: 15 },
    { id: "eu-39-41", name: "EU 39-41", count: 25 },
    { id: "eu-42-44", name: "EU 42-44", count: 30 },
    { id: "eu-45-47", name: "EU 45-47", count: 18 },
    { id: "one-size", name: "One Size", count: 12 },
  ];

  const products = [
    {
      id: 1,
      name: "Roces Speed Boot Pro",
      category: "speed-boots",
      price: 22500,
      originalPrice: 25000,
      image: "/lovable-uploads/623b866c-ffbd-4e83-968b-2d77eeabfdeb.png",
      rating: 4.8,
      reviews: 124,
      inStock: true,
      isNew: true,
      size: "eu-39-41",
      description: "Professional speed skating boots for competitive performance"
    },
    {
      id: 2,
      name: "Pink Tri-Skate Elite",
      category: "tri-skates",
      price: 12500,
      image: "/lovable-uploads/99a18184-f2b7-4bba-b235-1c4d71c8e30f.png",
      rating: 4.6,
      reviews: 89,
      inStock: true,
      isNew: true,
      size: "eu-36-38",
      description: "High-quality tri-skates perfect for intermediate to advanced skaters"
    },
    {
      id: 3,
      name: "Kids Adjustable Skates - Blue",
      category: "recreational",
      price: 5500,
      image: "/lovable-uploads/a49feb1d-d0a3-4bcf-bd9e-1ca81c228c25.png",
      rating: 4.7,
      reviews: 156,
      inStock: true,
      isNew: false,
      size: "eu-36-38",
      description: "Growing feet friendly with adjustable sizing system"
    },
    {
      id: 4,
      name: "Professional Chess Set",
      category: "chess-boards",
      price: 2500,
      image: "/lovable-uploads/848031fa-5575-46ac-8dce-26d65a0dc1dc.png",
      rating: 4.9,
      reviews: 78,
      inStock: true,
      isNew: false,
      size: "one-size",
      description: "Available in green & white, black & white, and other color combinations"
    },
    {
      id: 5,
      name: "Skate Protective Gear Set",
      category: "accessories",
      price: 2800,
      image: "/lovable-uploads/4cca761b-c95b-4b89-bbf3-7a865fc3ffe7.png",
      rating: 4.5,
      reviews: 203,
      inStock: true,
      isNew: false,
      size: "one-size",
      description: "Complete protection kit with knee pads, elbow pads, and wrist guards"
    },
    {
      id: 6,
      name: "Recreational Inline Skates",
      category: "recreational",
      price: 4800,
      image: "/lovable-uploads/e377afc2-2a94-4916-8045-73465917d834.png",
      rating: 4.4,
      reviews: 134,
      inStock: true,
      isNew: false,
      size: "eu-42-44",
      description: "Comfortable recreational skates for casual skating and fitness"
    },
  ];

  const handleAddToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: categories.find(c => c.id === product.category)?.name || product.category,
    });
    
    toast({
      title: "Added to Cart!",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleCategoryChange = (categoryId: string, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, categoryId]);
    } else {
      setSelectedCategories(selectedCategories.filter(id => id !== categoryId));
    }
  };

  const handleSizeChange = (sizeId: string, checked: boolean) => {
    if (checked) {
      setSelectedSizes([...selectedSizes, sizeId]);
    } else {
      setSelectedSizes(selectedSizes.filter(id => id !== sizeId));
    }
  };

  const filteredProducts = products
    .filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
      const matchesSize = selectedSizes.length === 0 || selectedSizes.includes(product.size);
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
      const matchesCollection = collectionType === 'all' || 
        (collectionType === 'skating' && ['speed-boots', 'tri-skates', 'recreational', 'accessories'].includes(product.category)) ||
        (collectionType === 'chess' && ['chess-boards', 'chess-pieces'].includes(product.category)) ||
        (collectionType === 'speed-skates' && product.category === 'speed-boots') ||
        (collectionType === 'chess-sets' && product.category === 'chess-boards');
      
      return matchesSearch && matchesCategory && matchesSize && matchesPrice && matchesCollection;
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
        case "popular":
          return b.reviews - a.reviews;
        default:
          return b.isNew ? 1 : -1;
      }
    });

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/shop" className="hover:text-primary">Shop</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{currentCollection.name}</span>
        </nav>

        {/* Collection Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">{currentCollection.name}</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {currentCollection.description}
          </p>
          <div className="mt-4">
            <Badge variant="outline">
              {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
            </Badge>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filter Sidebar */}
          <div className={`lg:w-80 space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                </h3>

                {/* Search */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-2 block">Search Products</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">
                    Price Range: KES {priceRange[0].toLocaleString()} - KES {priceRange[1].toLocaleString()}
                  </label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={30000}
                    min={0}
                    step={500}
                    className="w-full"
                  />
                </div>

                {/* Categories */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">Categories</label>
                  <div className="space-y-3">
                    {categories.map((category) => (
                      <div key={category.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={category.id}
                          checked={selectedCategories.includes(category.id)}
                          onCheckedChange={(checked) => handleCategoryChange(category.id, !!checked)}
                        />
                        <label 
                          htmlFor={category.id}
                          className="text-sm flex-1 flex justify-between cursor-pointer"
                        >
                          <span>{category.name}</span>
                          <span className="text-muted-foreground">({category.count})</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sizes */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">Sizes</label>
                  <div className="space-y-3">
                    {sizes.map((size) => (
                      <div key={size.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={size.id}
                          checked={selectedSizes.includes(size.id)}
                          onCheckedChange={(checked) => handleSizeChange(size.id, !!checked)}
                        />
                        <label 
                          htmlFor={size.id}
                          className="text-sm flex-1 flex justify-between cursor-pointer"
                        >
                          <span>{size.name}</span>
                          <span className="text-muted-foreground">({size.count})</span>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Clear Filters */}
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedSizes([]);
                    setPriceRange([0, 30000]);
                    setSearchQuery("");
                  }}
                >
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-8 p-4 bg-muted/30 rounded-lg">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                {showFilters ? 'Hide' : 'Show'} Filters
              </Button>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid3X3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="popular">Most Popular</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="name">Name A-Z</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Products */}
            {filteredProducts.length > 0 ? (
              <div className={
                viewMode === "grid" 
                  ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
                  : "space-y-4"
              }>
                {filteredProducts.map((product) => (
                  <Card key={product.id} className={`group product-card-hover ${
                    viewMode === "list" ? "flex flex-row overflow-hidden" : ""
                  }`}>
                    <CardContent className={`p-0 ${viewMode === "list" ? "flex w-full" : ""}`}>
                      <div className={`relative overflow-hidden ${
                        viewMode === "list" 
                          ? "w-48 flex-shrink-0" 
                          : "rounded-t-lg"
                      }`}>
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className={`object-cover group-hover:scale-110 transition-transform duration-300 ${
                            viewMode === "list" 
                              ? "w-full h-full" 
                              : "w-full h-48"
                          }`}
                        />
                        <div className="absolute top-2 left-2 flex gap-2">
                          {product.isNew && (
                            <Badge className="bg-accent">NEW</Badge>
                          )}
                          {product.originalPrice && (
                            <Badge variant="destructive">SALE</Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className={`space-y-3 ${
                        viewMode === "list" 
                          ? "p-6 flex-1 flex flex-col justify-between" 
                          : "p-4"
                      }`}>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="text-xs">
                              {categories.find(c => c.id === product.category)?.name}
                            </Badge>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs text-muted-foreground">
                                {product.rating} ({product.reviews})
                              </span>
                            </div>
                          </div>
                          
                          <h3 className="font-semibold group-hover:text-primary transition-colors line-clamp-2">
                            {product.name}
                          </h3>
                          
                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {product.description}
                          </p>
                        </div>
                        
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="space-x-2">
                              <span className="font-bold text-lg price-highlight">
                                KES {product.price.toLocaleString()}
                              </span>
                              {product.originalPrice && (
                                <span className="text-sm text-muted-foreground line-through">
                                  KES {product.originalPrice.toLocaleString()}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className={viewMode === "list" ? "flex gap-2" : ""}>
                            <Link to={`/product/${product.id}`} className="block flex-1">
                              <Button variant="outline" className="w-full">
                                View Details
                              </Button>
                            </Link>
                            <Button 
                              className={viewMode === "list" ? "flex-1" : "w-full"} 
                              onClick={() => handleAddToCart(product)}
                            >
                              <ShoppingCart className="mr-2 h-4 w-4" />
                              Add to Cart
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search or filter criteria.
                </p>
                <Button 
                  variant="outline"
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedSizes([]);
                    setPriceRange([0, 30000]);
                    setSearchQuery("");
                  }}
                >
                  Clear All Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Collection;