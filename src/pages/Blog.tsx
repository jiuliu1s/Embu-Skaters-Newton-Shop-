import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Clock, User, Search, ArrowRight, BookOpen, Target, Zap } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Blog = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Articles", icon: BookOpen, count: 12 },
    { id: "skating", name: "Skating Guides", icon: Zap, count: 5 },
    { id: "chess", name: "Chess Strategies", icon: Target, count: 4 },
    { id: "events", name: "Local Events", icon: User, count: 3 },
  ];

  const articles = [
    {
      id: 1,
      title: "Complete Beginner's Guide to Inline Skating",
      excerpt: "Everything you need to know to start your skating journey safely and confidently. From choosing your first pair of skates to mastering basic techniques.",
      content: `
        <h2>Getting Started with Inline Skating</h2>
        <p>Inline skating is an incredible sport that combines fitness, fun, and freedom. Whether you're looking to stay fit, commute, or just have fun, skating offers something for everyone.</p>
        
        <h3>Choosing Your First Skates</h3>
        <p>Your first pair of skates is crucial for a positive experience. Here's what to consider:</p>
        <ul>
          <li><strong>Fit:</strong> Skates should be snug but not painful. Your toes should just touch the front.</li>
          <li><strong>Support:</strong> Look for skates with good ankle support, especially as a beginner.</li>
          <li><strong>Wheel size:</strong> Larger wheels (80-90mm) are better for outdoor skating and speed.</li>
        </ul>
        
        <h3>Essential Safety Gear</h3>
        <p>Never skip safety gear, especially when starting:</p>
        <ul>
          <li>Helmet (most important!)</li>
          <li>Knee pads</li>
          <li>Elbow pads</li>
          <li>Wrist guards</li>
        </ul>
        
        <h3>Basic Techniques</h3>
        <p>Master these fundamentals before moving to advanced techniques:</p>
        <ol>
          <li><strong>Standing:</strong> Keep feet parallel, knees slightly bent</li>
          <li><strong>Gliding:</strong> Push off with one foot, glide on the other</li>
          <li><strong>Stopping:</strong> Learn the heel brake first, then T-stop</li>
          <li><strong>Turning:</strong> Lean into turns, use your edges</li>
        </ol>
      `,
      category: "skating",
      readTime: "8 min read",
      author: "Newton",
      date: "2024-01-15",
      image: "/lovable-uploads/placeholder.svg",
      featured: true,
    },
    {
      id: 2,
      title: "Chess Opening Principles Every Player Should Know",
      excerpt: "Master the fundamentals with these essential opening principles that will improve your game regardless of your current level.",
      content: `
        <h2>Foundation of Strong Chess Play</h2>
        <p>The opening phase of chess sets the tone for the entire game. Understanding basic principles will give you a solid foundation for any position.</p>
        
        <h3>Control the Center</h3>
        <p>The four central squares (e4, e5, d4, d5) are the most important on the board. Control them with pawns and pieces.</p>
        
        <h3>Develop Your Pieces</h3>
        <p>Bring your knights and bishops into active positions before moving the same piece twice.</p>
        
        <h3>King Safety</h3>
        <p>Castle early to get your king to safety. A safe king allows you to play more aggressively.</p>
      `,
      category: "chess",
      readTime: "6 min read",
      author: "Newton",
      date: "2024-01-12",
      image: "/lovable-uploads/placeholder.svg",
      featured: true,
    },
    {
      id: 3,
      title: "Embu Skating Community: Weekly Meetups",
      excerpt: "Join our growing skating community every Saturday morning. All skill levels welcome for fun, learning, and friendship.",
      content: `
        <h2>Building Community Through Skating</h2>
        <p>Every Saturday at 8 AM, skaters from across Embu gather for our weekly community skate. It's more than just exercise—it's about building connections.</p>
        
        <h3>What to Expect</h3>
        <ul>
          <li>Warm-up exercises and stretching</li>
          <li>Skill-building sessions for beginners</li>
          <li>Group skate through scenic routes</li>
          <li>Cool-down and social time</li>
        </ul>
        
        <h3>All Levels Welcome</h3>
        <p>Whether you're on your first day or your thousandth, everyone is welcome. We have experienced skaters ready to help newcomers.</p>
      `,
      category: "events",
      readTime: "4 min read",
      author: "Newton",
      date: "2024-01-10",
      image: "/lovable-uploads/placeholder.svg",
      featured: false,
    },
    {
      id: 4,
      title: "Maintaining Your Inline Skates: A Complete Guide",
      excerpt: "Keep your skates in top condition with proper maintenance. Learn how to clean, lubricate, and replace parts for optimal performance.",
      category: "skating",
      readTime: "10 min read",
      author: "Newton",
      date: "2024-01-08",
      image: "/lovable-uploads/placeholder.svg",
      featured: false,
    },
    {
      id: 5,
      title: "The Psychology of Chess: Mental Strategies for Success",
      excerpt: "Chess is as much a mental game as it is about moves. Discover psychological techniques used by masters to stay focused and confident.",
      category: "chess",
      readTime: "7 min read",
      author: "Newton",
      date: "2024-01-05",
      image: "/lovable-uploads/placeholder.svg",
      featured: false,
    },
    {
      id: 6,
      title: "Speed Skating vs Recreational Skating: Which Path is Right for You?",
      excerpt: "Explore the differences between speed skating and recreational skating to determine which style matches your goals and interests.",
      category: "skating",
      readTime: "5 min read",
      author: "Newton",
      date: "2024-01-03",
      image: "/lovable-uploads/placeholder.svg",
      featured: false,
    },
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticles = articles.filter(article => article.featured);

  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <Badge variant="secondary" className="mb-4">The Playbook</Badge>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Learn & Grow</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover expert tips, strategies, and community stories from the world of skating and chess. 
              Your journey to mastery starts here.
            </p>
          </div>
        </section>

        {/* Search and Categories */}
        <section className="py-8 border-b">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Categories */}
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => {
                  const Icon = category.icon;
                  return (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category.id)}
                      className="flex items-center gap-2"
                    >
                      <Icon className="h-4 w-4" />
                      {category.name}
                      <Badge variant="secondary" className="ml-1 text-xs">
                        {category.count}
                      </Badge>
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Articles */}
        {selectedCategory === "all" && (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="flex items-center gap-2 mb-8">
                <Badge variant="secondary">Featured</Badge>
                <h2 className="text-2xl font-bold">Must-Read Articles</h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredArticles.map((article) => (
                  <Card key={article.id} className="group hover:shadow-elegant transition-all duration-300 hover:scale-105">
                    <CardContent className="p-0">
                      <div className="relative overflow-hidden rounded-t-lg">
                        <img 
                          src={article.image}
                          alt={article.title}
                          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-accent">Featured</Badge>
                        </div>
                      </div>
                      
                      <div className="p-6 space-y-4">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <Badge variant="outline">
                            {categories.find(c => c.id === article.category)?.name}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{article.readTime}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            <span>{article.author}</span>
                          </div>
                        </div>
                        
                        <h3 className="font-bold text-xl group-hover:text-primary transition-colors">
                          {article.title}
                        </h3>
                        
                        <p className="text-muted-foreground line-clamp-3">
                          {article.excerpt}
                        </p>
                        
                        <Button variant="ghost" className="p-0 h-auto group-hover:text-primary">
                          Read Full Article
                          <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Articles */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-2">
                {selectedCategory === "all" ? "All Articles" : 
                 categories.find(c => c.id === selectedCategory)?.name}
              </h2>
              <p className="text-muted-foreground">
                {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''} found
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => (
                <Card key={article.id} className="group hover:shadow-elegant transition-all duration-300 hover:scale-105">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden rounded-t-lg">
                      <img 
                        src={article.image}
                        alt={article.title}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      {article.featured && (
                        <div className="absolute top-2 left-2">
                          <Badge className="bg-accent text-xs">Featured</Badge>
                        </div>
                      )}
                    </div>
                    
                    <div className="p-6 space-y-4">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <Badge variant="outline">
                          {categories.find(c => c.id === article.category)?.name}
                        </Badge>
                        <span>{new Date(article.date).toLocaleDateString()}</span>
                      </div>
                      
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm line-clamp-3">
                        {article.excerpt}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            <span>{article.author}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{article.readTime}</span>
                          </div>
                        </div>
                      </div>
                      
                      <Button variant="ghost" className="w-full justify-between p-0 h-auto text-left group-hover:text-primary">
                        Read Article
                        <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredArticles.length === 0 && (
              <div className="text-center py-16">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No articles found</h3>
                <p className="text-muted-foreground">Try adjusting your search or browse a different category.</p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter Signup */}
        <section className="py-16 bg-navy text-navy-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-lg text-navy-foreground/90 max-w-2xl mx-auto mb-8">
              Get the latest articles, tips, and community updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input 
                placeholder="Enter your email" 
                className="bg-white text-black"
              />
              <Button variant="secondary" size="lg">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;