import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-bold text-xl text-white">Embu Skaters</h3>
            <p className="text-navy-foreground/80">
              Where Motion Meets Mind. Your premier destination for inline skating gear and chess equipment in Embu.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 cursor-pointer hover:text-white transition-colors" />
              <Instagram className="h-5 w-5 cursor-pointer hover:text-white transition-colors" />
              <Twitter className="h-5 w-5 cursor-pointer hover:text-white transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/shop" className="hover:text-white transition-colors">Shop All</Link>
              <Link to="/shop?category=skates" className="hover:text-white transition-colors">Inline Skates</Link>
              <Link to="/shop?category=chess" className="hover:text-white transition-colors">Chess Sets</Link>
              <Link to="/shop?category=legacy" className="hover:text-white transition-colors">Legacy Gear</Link>
              <Link to="/blog" className="hover:text-white transition-colors">The Playbook</Link>
            </nav>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Categories</h4>
            <nav className="flex flex-col space-y-2">
              <Link to="/shop?category=speed-boots" className="hover:text-white transition-colors">Speed Boots</Link>
              <Link to="/shop?category=tri-skates" className="hover:text-white transition-colors">Tri Skates</Link>
              <Link to="/shop?category=recreational" className="hover:text-white transition-colors">Recreational Skates</Link>
              <Link to="/shop?category=chess-boards" className="hover:text-white transition-colors">Chess Boards</Link>
              <Link to="/shop?category=chess-apparel" className="hover:text-white transition-colors">Chess Apparel</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="font-semibold text-white">Visit Our Store</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-white mt-0.5 flex-shrink-0" />
                <span>Embu, Kenya<br />Main Street</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-white" />
                <span>0707700140</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-5 w-5 text-white" />
                <span>Embuskatingclub@gmail.com</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="h-5 w-5 text-white mt-0.5" />
                <div>
                  <div>Mon-Fri: 9AM-6PM</div>
                  <div>Sat: 9AM-4PM</div>
                  <div>Sun: Closed</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-navy-foreground/20 mt-8 pt-8 text-center">
          <p className="text-navy-foreground/60">
            © 2024 Embu Skaters. All rights reserved. | Where Motion Meets Mind
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;