import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import BookingDialog from "./BookingDialog";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Rooms", to: "/rooms" },
    { name: "Dining", to: "/dining" },
    { name: "Spa", to: "/spa" },
    { name: "Events", to: "/events" },
    { name: "Gallery", to: "/gallery" },
    { name: "Contact", to: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-gradient-to-r from-[#f8e7c9]/80 via-[#fffbe6]/80 to-[#f8e7c9]/80 backdrop-blur-xl border-b border-[#e2c275]/40 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0 text-left mr-auto"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-2xl font-serif font-bold text-[#bfa76a] drop-shadow-lg tracking-wide cursor-pointer hover:scale-105 hover:text-[#e2c275] transition-transform duration-300 text-left">
              <span className="bg-gradient-to-r from-[#bfa76a] via-[#e2c275] to-[#fffbe6] bg-clip-text text-transparent animate-gradient-x">Fortune Park</span>
              <span className="text-[#0A1D56] ml-1">Palampur</span>
            </h1>
            <p className="text-xs text-[#7c6f57] -mt-1 italic text-left">Member ITC Hotels Group</p>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navItems.map((item) => (
                <motion.a
                  key={item.name}
                  href={item.to}
                  whileHover={{ scale: 1.13, color: '#bfa76a', textShadow: '0 0 8px #e2c275' }}
                  className="text-[#0A1D56] hover:text-[#bfa76a] transition-colors duration-300 text-base font-semibold px-2 py-1 rounded-lg shadow-sm hover:bg-[#f8e7c9]/60"
                  style={{ boxShadow: '0 2px 8px rgba(191,167,106,0.08)' }}
                >
                  {item.name}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Call to Action */}
          <motion.div
            className="hidden md:flex items-center space-x-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <a href="tel:+918894567890" className="text-[#bfa76a] hover:text-[#e2c275] transition-colors text-base font-semibold">
              +91&nbsp;8894567890
            </a>
            <BookingDialog>
              <Button variant="default" className="bg-gradient-to-r from-[#bfa76a] to-[#e2c275] hover:from-[#e2c275] hover:to-[#bfa76a] text-white font-bold shadow-lg px-5 py-2 rounded-full transition-all duration-300">
                Book Now
              </Button>
            </BookingDialog>
          </motion.div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-accent transition-colors"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <motion.div
          className="md:hidden"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-gradient-to-br from-[#fffbe6] via-[#f8e7c9] to-[#e2c275] border-b border-[#e2c275]/40 shadow-lg rounded-b-xl">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.to}
                className="block px-3 py-2 text-[1.08rem] font-bold tracking-wide text-[#0A1D56] hover:text-[#bfa76a] transition-colors rounded-lg hover:bg-[#f8e7c9]/60"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <div className="px-3 py-2 border-t border-[#e2c275]/40 mt-4">
              <a href="tel:+918894567890" className="block text-[#bfa76a] mb-3 font-bold tracking-wide text-[1.08rem]">
                +91&nbsp;8894567890
              </a>
              <BookingDialog>
                <Button variant="default" className="w-full bg-gradient-to-r from-[#bfa76a] to-[#e2c275] hover:from-[#e2c275] hover:to-[#bfa76a] text-white font-bold shadow-lg px-5 py-2 rounded-full transition-all duration-300">
                  Book Now
                </Button>
              </BookingDialog>
            </div>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navigation;