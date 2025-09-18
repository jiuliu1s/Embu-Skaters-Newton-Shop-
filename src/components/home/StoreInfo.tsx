import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, Phone, Mail, Navigation } from "lucide-react";
import { Link } from "react-router-dom";

const StoreInfo = () => {
  const storeHours = [
    { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 4:00 PM" },
    { day: "Sunday", hours: "Closed" },
  ];

  return (
    <section className="py-16 bg-navy">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Store Information */}
          <div className="text-navy-foreground space-y-6">
            <div>
              <h2 className="text-4xl font-bold text-white mb-4">Visit Our Store</h2>
              <p className="text-lg text-navy-foreground/90">
                Experience our products firsthand at our physical location in Embu. 
                Get expert advice and try before you buy.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Location</h3>
                  <p className="text-navy-foreground/90">
                    Main Street, Embu<br />
                    Embu County, Kenya
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-2">Store Hours</h3>
                  <div className="space-y-1">
                    {storeHours.map((schedule, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-navy-foreground/90">{schedule.day}</span>
                        <span className="text-white font-medium">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Phone</h3>
                  <a 
                    href="tel:0707700140" 
                    className="text-navy-foreground/90 hover:text-white transition-colors"
                  >
                    0707700140
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Email</h3>
                  <a 
                    href="mailto:Embuskatingclub@gmail.com" 
                    className="text-navy-foreground/90 hover:text-white transition-colors break-all"
                  >
                    Embuskatingclub@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button asChild variant="secondary" size="lg">
                <Link to="/contact">
                  <Navigation className="mr-2 h-4 w-4" />
                  Get Directions
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-navy-foreground text-navy-foreground hover:bg-navy-foreground hover:text-navy">
                <a href="tel:0707700140">
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </a>
              </Button>
            </div>
          </div>

          {/* Store Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">Free</div>
                <div className="text-lg font-semibold mb-1">Consultations</div>
                <div className="text-sm text-navy-foreground/80">
                  Expert advice on gear selection
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">Try</div>
                <div className="text-lg font-semibold mb-1">Before You Buy</div>
                <div className="text-sm text-navy-foreground/80">
                  Test skates for perfect fit
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">Local</div>
                <div className="text-lg font-semibold mb-1">Pickup Available</div>
                <div className="text-sm text-navy-foreground/80">
                  Order online, collect in-store
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 border-white/20 text-white">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-primary mb-2">Expert</div>
                <div className="text-lg font-semibold mb-1">Maintenance</div>
                <div className="text-sm text-navy-foreground/80">
                  Skate servicing & repairs
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StoreInfo;