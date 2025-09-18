import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, User, BookOpen } from "lucide-react";

const PlaybookSection = () => {
  const articles = [
    {
      id: 1,
      title: "Beginner's Guide to Inline Skating",
      excerpt: "Everything you need to know to start your skating journey safely and confidently.",
      category: "Skating Guides",
      readTime: "5 min read",
      author: "Newton",
      date: "2024-01-15",
      image: "/lovable-uploads/placeholder.svg",
    },
    {
      id: 2,
      title: "Chess Opening Strategies for Beginners",
      excerpt: "Master the fundamentals with these essential opening principles every chess player should know.",
      category: "Chess Strategies", 
      readTime: "8 min read",
      author: "Newton",
      date: "2024-01-12",
      image: "/lovable-uploads/placeholder.svg",
    },
    {
      id: 3,
      title: "Embu Skating Community Events",
      excerpt: "Join our weekly skating meetups and monthly tournaments. Building a stronger skating community.",
      category: "Local Events",
      readTime: "3 min read",
      author: "Newton",
      date: "2024-01-10",
      image: "/lovable-uploads/placeholder.svg",
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="h-6 w-6 text-primary" />
            <Badge variant="secondary">The Playbook</Badge>
          </div>
          <h2 className="text-4xl font-bold mb-4">Learn & Grow</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover expert tips, strategies, and community stories from the world of skating and chess.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {articles.map((article) => (
            <Card key={article.id} className="group hover:shadow-elegant transition-all duration-300 hover:scale-105">
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90 text-foreground">
                      {article.category}
                    </Badge>
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <h3 className="font-bold text-lg group-hover:text-primary transition-colors line-clamp-2">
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
                    <span>{new Date(article.date).toLocaleDateString()}</span>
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

        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/blog">
              View All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PlaybookSection;