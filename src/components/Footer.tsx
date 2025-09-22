import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Rooms & Suites", href: "#rooms" },
    { name: "Dining", href: "#dining" },
    { name: "Spa & Wellness", href: "#spa" },
    { name: "Events", href: "#events" },
    { name: "Gallery", href: "#gallery" }
  ];

  const services = [
    { name: "Room Service", href: "#" },
    { name: "Conference Facilities", href: "#" },
    { name: "Wedding Planning", href: "#" },
    { name: "Airport Transfer", href: "#" },
    { name: "Laundry Service", href: "#" },
    { name: "Car Rental", href: "#" }
  ];

  return (
  <footer className="text-[#363636]" style={{ backgroundColor: 'rgba(212,212,212,0.4)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Hotel Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-2">
                  Fortune Park <span className="text-accent">Palampur</span>
                </h3>
                <p className="text-[#363636] text-sm mb-4">Member ITC Hotels Group</p>
                <p className="text-[#363636] leading-relaxed">
                  Experience luxury hospitality in the scenic Kangra Valley with premium amenities, 
                  world-class dining, and breathtaking mountain views.
                </p>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="h-4 w-4 text-accent" />
                  <span className="text-sm text-[#363636]">+91 8894567890</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-4 w-4 text-accent" />
                  <span className="text-sm text-[#363636]">info@fortuneparkpalampur.com</span>
                </div>
                <div className="flex items-start space-x-3">
                  <MapPin className="h-4 w-4 text-accent mt-1" />
                  <span className="text-sm text-[#363636]">
                    Kangra Valley, Palampur<br />
                    Himachal Pradesh - 176061
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-[#363636]">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a 
                      href={link.href}
                      className="text-[#363636] hover:text-accent transition-colors text-sm"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-[#363636]">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a 
                      href={service.href}
                      className="text-[#363636] hover:text-accent transition-colors text-sm"
                    >
                      {service.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-lg font-semibold mb-6 text-[#363636]">Stay Connected</h4>
              <p className="text-[#363636] text-sm mb-4">
                Subscribe to receive special offers and updates about Fortune Park Palampur.
              </p>
              
              <div className="space-y-4">
                <div className="flex">
                  <Input 
                    placeholder="Enter your email"
                    className="bg-white/10 border-[#363636] text-[#363636] placeholder:text-[#363636] rounded-r-none"
                  />
                  <Button 
                    className="bg-accent hover:bg-accent/90 text-white rounded-l-none"
                  >
                    Subscribe
                  </Button>
                </div>
                
                <div className="flex space-x-4">
                  <a 
                    href="#" 
                    className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a 
                    href="#" 
                    className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a 
                    href="#" 
                    className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                  <a 
                    href="#" 
                    className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors"
                  >
                    <Youtube className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-white/20 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-[#363636] text-sm">
              © 2024 Fortune Park Palampur. All rights reserved. | Member ITC Hotels Group
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-[#363636] hover:text-accent transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-[#363636] hover:text-accent transition-colors">
                Terms & Conditions
              </a>
              <a href="#" className="text-[#363636] hover:text-accent transition-colors">
                Cancellation Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;