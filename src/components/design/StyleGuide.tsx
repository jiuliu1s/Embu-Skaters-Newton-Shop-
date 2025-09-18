import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const StyleGuide = () => {
  const colors = [
    { name: 'Primary (Electric Blue)', css: 'hsl(210, 100%, 50%)', hex: '#0080FF', usage: 'Main CTAs, links, skating energy', shopifyClass: 'btn btn--primary' },
    { name: 'Secondary (Vibrant Orange)', css: 'hsl(25, 100%, 55%)', hex: '#FF8C00', usage: 'Action buttons, highlights', shopifyClass: 'btn btn--secondary' },
    { name: 'Navy (Chess Sophistication)', css: 'hsl(220, 40%, 20%)', hex: '#334155', usage: 'Headers, premium elements', shopifyClass: 'header--dark' },
    { name: 'Accent (Success Green)', css: 'hsl(142, 76%, 36%)', hex: '#16A34A', usage: 'Success states, add to cart', shopifyClass: 'btn btn--accent' },
    { name: 'Background', css: 'hsl(0, 0%, 100%)', hex: '#FFFFFF', usage: 'Main background', shopifyClass: 'page-width' },
    { name: 'Foreground', css: 'hsl(220, 15%, 15%)', hex: '#262626', usage: 'Body text', shopifyClass: 'body-text' },
    { name: 'Muted', css: 'hsl(220, 10%, 95%)', hex: '#F1F5F9', usage: 'Subtle backgrounds', shopifyClass: 'color-background-2' },
    { name: 'Border', css: 'hsl(220, 13%, 91%)', hex: '#E2E8F0', usage: 'Card borders, dividers', shopifyClass: 'border' },
  ];

  const fonts = [
    { name: 'Inter', usage: 'Primary font for headings and UI (Available in Shopify)', weight: '400, 500, 600, 700', shopifyName: 'Helvetica Neue' },
    { name: 'Playfair Display', usage: 'Accent font for sophisticated elements (Available in Shopify)', weight: '400, 600, 700', shopifyName: 'Times New Roman' },
    { name: 'System Font Stack', usage: 'Fallback for performance', weight: '400, 500, 600, 700', shopifyName: 'system-ui' },
  ];

  const components = [
    { name: 'Primary Button', variant: 'default', shopifyClass: 'btn product-form__cart-submit' },
    { name: 'Secondary Button', variant: 'secondary', shopifyClass: 'btn btn--secondary' },
    { name: 'Outline Button', variant: 'outline', shopifyClass: 'btn btn--tertiary' },
    { name: 'Accent Button', variant: 'accent', shopifyClass: 'btn btn--accent' },
    { name: 'Navy Button', variant: 'navy', shopifyClass: 'btn btn--navy' },
    { name: 'Ghost Button', variant: 'ghost', shopifyClass: 'link' },
  ];

  const shopifyPatterns = [
    { name: 'Product Card', description: 'Standard e-commerce product display', elements: ['Product image', 'Title', 'Price', 'Add to cart button', 'Quick view'] },
    { name: 'Collection Header', description: 'Page title with description and filters', elements: ['Collection title', 'Description', 'Sort dropdown', 'Filter sidebar toggle'] },
    { name: 'Cart Drawer', description: 'Sliding cart with item management', elements: ['Item list', 'Quantity controls', 'Remove buttons', 'Subtotal', 'Checkout button'] },
    { name: 'Product Gallery', description: 'Main product image with thumbnails', elements: ['Main image', 'Thumbnail navigation', 'Zoom functionality', 'Image badges'] },
    { name: 'Navigation Menu', description: 'Site navigation with mega menu support', elements: ['Logo', 'Main navigation', 'Search', 'Account', 'Cart icon'] },
  ];

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold hero-text">Embu Skaters</h1>
          <p className="text-xl text-muted-foreground">Shopify Design System & Style Guide</p>
          <p className="text-lg text-navy">Where Motion Meets Mind</p>
        </div>

        {/* Brand Colors */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Color Palette</CardTitle>
            <p className="text-muted-foreground">
              Shopify-friendly HSL color system combining skating energy with chess sophistication
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {colors.map((color) => (
                <div key={color.name} className="space-y-3">
                  <div
                    className="h-20 w-full rounded-lg border"
                    style={{ backgroundColor: color.hex }}
                  />
                <div>
                  <h3 className="font-semibold">{color.name}</h3>
                  <p className="text-sm text-muted-foreground">{color.hex}</p>
                  <p className="text-sm text-muted-foreground">{color.css}</p>
                  <p className="text-xs text-navy mt-1">{color.usage}</p>
                  {color.shopifyClass && (
                    <p className="text-xs font-mono bg-muted px-2 py-1 rounded mt-1">
                      .{color.shopifyClass}
                    </p>
                  )}
                </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Typography */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Typography</CardTitle>
            <p className="text-muted-foreground">
              Font combinations available in Shopify's font library
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            {fonts.map((font) => (
              <div key={font.name} className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">{font.name}</h3>
                  <p className="text-sm text-muted-foreground">{font.usage}</p>
                  <p className="text-xs text-navy">Weights: {font.weight}</p>
                  {font.shopifyName && (
                    <p className="text-xs font-mono bg-muted px-2 py-1 rounded mt-1">
                      Shopify: {font.shopifyName}
                    </p>
                  )}
                </div>
                
                <div className={font.name === 'Inter' ? 'font-sans' : 'font-serif'}>
                  <h1 className="text-4xl font-bold mb-2">Headline Example</h1>
                  <h2 className="text-2xl font-semibold mb-2">Subheading Example</h2>
                  <p className="text-base">
                    Body text example for product descriptions and general content. 
                    This shows how the font renders in paragraph form.
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Button Styles */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Button Components</CardTitle>
            <p className="text-muted-foreground">
              Standard e-commerce button styles for Shopify implementation
            </p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {components.map((component) => (
                <div key={component.name} className="space-y-3">
                  <Button variant={component.variant as any} className="w-full">
                    {component.name}
                  </Button>
                  <div>
                    <h3 className="font-medium text-sm">{component.name}</h3>
                    <p className="text-xs text-muted-foreground">variant="{component.variant}"</p>
                    {component.shopifyClass && (
                      <p className="text-xs font-mono bg-muted px-2 py-1 rounded mt-1">
                        .{component.shopifyClass}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Component Examples */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">E-commerce Components</CardTitle>
            <p className="text-muted-foreground">
              Key UI elements for Shopify store implementation
            </p>
          </CardHeader>
          <CardContent className="space-y-8">
            {/* Product Card Example */}
            <div>
              <h3 className="font-semibold mb-4">Product Card</h3>
              <div className="bg-card border rounded-lg p-4 max-w-sm">
                <div className="bg-muted h-48 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-muted-foreground">Product Image</span>
                </div>
                <Badge className="mb-2">New Arrival</Badge>
                <h4 className="font-semibold">Speed Skates Pro</h4>
                <p className="text-sm text-muted-foreground mb-2">High-performance inline skates</p>
                <p className="font-bold text-lg text-primary">KES 22,500</p>
                <Button className="w-full mt-3">Add to Cart</Button>
              </div>
            </div>

            {/* Navigation Example */}
            <div>
              <h3 className="font-semibold mb-4">Navigation Menu</h3>
              <nav className="flex space-x-6 p-4 bg-muted rounded-lg">
                <a href="#" className="font-medium hover:text-primary transition-colors">Home</a>
                <a href="#" className="font-medium hover:text-primary transition-colors">Skating</a>
                <a href="#" className="font-medium hover:text-primary transition-colors">Chess</a>
                <a href="#" className="font-medium hover:text-primary transition-colors">Legacy Gear</a>
                <a href="#" className="font-medium hover:text-primary transition-colors">The Playbook</a>
                <a href="#" className="font-medium hover:text-primary transition-colors">About Us</a>
              </nav>
            </div>
          </CardContent>
        </Card>

        {/* Implementation Notes */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Shopify Implementation Notes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold">Shopify CSS Variables</h3>
              <div className="bg-muted p-4 rounded-lg font-mono text-sm space-y-1">
                <p>/* Primary Colors */</p>
                <p>--primary: 210 100% 50%; /* Electric Blue */</p>
                <p>--secondary: 25 100% 55%; /* Vibrant Orange */</p>
                <p>--accent: 142 76% 36%; /* Success Green */</p>
                <p>--navy: 220 40% 20%; /* Chess Navy */</p>
                <p></p>
                <p>/* Design Tokens */</p>
                <p>--radius: 0.75rem;</p>
                <p>--gradient-primary: linear-gradient(135deg, hsl(var(--primary)), hsl(var(--primary-glow)));</p>
                <p>--shadow-elegant: 0 10px 30px -10px hsl(var(--primary) / 0.3);</p>
              </div>
            </div>

            <div>
              <h3 className="font-semibold">Shopify Theme Integration</h3>
              <div className="bg-muted p-4 rounded-lg text-sm space-y-2">
                <p><strong>settings_schema.json:</strong> Add color picker settings for customization</p>
                <p><strong>base.css:</strong> Include CSS custom properties in theme globals</p>
                <p><strong>component-product-card.css:</strong> Product card specific styles</p>
                <p><strong>section-header.css:</strong> Navigation and header styles</p>
                <p><strong>theme.liquid:</strong> Include font preloads for performance</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold">Shopify Design Principles</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Mobile-First:</strong> Design for mobile, enhance for desktop</li>
                <li><strong>Performance:</strong> Optimize images, lazy load, minimize CSS</li>
                <li><strong>Accessibility:</strong> WCAG 2.1 AA compliance, keyboard navigation</li>
                <li><strong>Semantic HTML:</strong> Use proper heading hierarchy and landmarks</li>
                <li><strong>Consistent Spacing:</strong> 8px grid system for all margins/padding</li>
                <li><strong>Brand Colors:</strong> Use HSL custom properties for theme flexibility</li>
                <li><strong>Hover States:</strong> Clear feedback for all interactive elements</li>
                <li><strong>Loading States:</strong> Skeleton screens and progressive enhancement</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold">E-commerce UX Guidelines</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li><strong>Product Images:</strong> High quality, multiple angles, zoom functionality</li>
                <li><strong>Add to Cart:</strong> Always visible, clear state feedback</li>
                <li><strong>Price Display:</strong> Clear hierarchy, show savings prominently</li>
                <li><strong>Search & Filter:</strong> Predictive search, faceted navigation</li>
                <li><strong>Trust Signals:</strong> Reviews, badges, security indicators</li>
                <li><strong>Mobile Cart:</strong> Slide-out drawer, easy quantity adjustment</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold">Shopify Responsive Breakpoints</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-muted p-3 rounded">
                  <p className="font-medium">Mobile</p>
                  <p className="text-sm text-muted-foreground">&lt; 750px</p>
                  <p className="text-xs text-navy">1-2 cols</p>
                </div>
                <div className="bg-muted p-3 rounded">
                  <p className="font-medium">Tablet</p>
                  <p className="text-sm text-muted-foreground">750px - 990px</p>
                  <p className="text-xs text-navy">2-3 cols</p>
                </div>
                <div className="bg-muted p-3 rounded">
                  <p className="font-medium">Small Desktop</p>
                  <p className="text-sm text-muted-foreground">990px - 1200px</p>
                  <p className="text-xs text-navy">3-4 cols</p>
                </div>
                <div className="bg-muted p-3 rounded">
                  <p className="font-medium">Large Desktop</p>
                  <p className="text-sm text-muted-foreground">&gt; 1200px</p>
                  <p className="text-xs text-navy">4+ cols</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold">Implementation Checklist</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Theme Setup</h4>
                  <ul className="text-sm space-y-1">
                    <li>✓ Configure color settings</li>
                    <li>✓ Set up typography scale</li>
                    <li>✓ Import custom CSS variables</li>
                    <li>✓ Add brand assets</li>
                  </ul>
                </div>
                <div className="bg-muted p-4 rounded-lg">
                  <h4 className="font-medium mb-2">Components</h4>
                  <ul className="text-sm space-y-1">
                    <li>✓ Product card template</li>
                    <li>✓ Collection header</li>
                    <li>✓ Cart drawer functionality</li>
                    <li>✓ Navigation menu</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StyleGuide;