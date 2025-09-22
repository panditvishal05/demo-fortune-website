import { Button } from "@/components/ui/button";
import { Star, MapPin, Utensils, Bed, ChevronDown } from "lucide-react";
import heroImage from "@/assets/hotel-hero-new.jpg";
import BookingDialog from "./BookingDialog";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background Image */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})`, willChange: 'transform' }}
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />

  {/* Black Overlay + Luxury Gradient Overlay */}
  <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.1)' }} />
  <div className="absolute inset-0 bg-gradient-to-br from-[#0A1D56]/70 via-[#bfa76a]/40 to-[#fffbe6]/60" />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-serif font-extrabold mb-2 leading-tight drop-shadow-xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <span className="bg-gradient-to-r from-[#bfa76a] via-[#e2c275] to-[#fffbe6] bg-clip-text text-transparent animate-gradient-x block">Fortune Park</span>
          <span className="text-[#e2c275] block mt-2 text-2xl md:text-3xl lg:text-4xl font-bold" style={{ fontSize: '50%' }}>Palampur</span>
        </motion.h1>
        <motion.p
          className="text-lg md:text-xl text-white/90 mb-2 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          Member ITC Hotels Group
        </motion.p>
        <motion.p
          className="text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          Luxury 4-star hotel nestled in the scenic Kangra Valley, offering modern amenities, world-class dining, and a peaceful escape amidst the mountains.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
        >
          <BookingDialog>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-[#bfa76a] to-[#e2c275] hover:from-[#e2c275] hover:to-[#bfa76a] text-white font-bold shadow-lg px-8 py-3 text-lg rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              Book Your Stay
            </Button>
          </BookingDialog>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-[#e2c275] text-[#0A1D56] hover:bg-[#fffbe6] hover:text-[#bfa76a] font-bold px-8 py-3 text-lg rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            onClick={() => document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Rooms
          </Button>
        </motion.div>

        {/* Quick Info Bar */}
        <motion.div
          className="mt-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
        >
          <div className="bg-gradient-to-r from-[#fffbe6]/60 via-[#bfa76a]/20 to-[#e2c275]/30 backdrop-blur-md rounded-2xl p-6 border border-[#e2c275]/30 shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex items-center justify-center space-x-2">
                <Star className="h-5 w-5 text-[#bfa76a]" />
                <span className="text-sm font-semibold text-[#0A1D56]">4-Star Hotel</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <MapPin className="h-5 w-5 text-[#bfa76a]" />
                <span className="text-sm font-semibold text-[#0A1D56]">Scenic Location</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Utensils className="h-5 w-5 text-[#bfa76a]" />
                <span className="text-sm font-semibold text-[#0A1D56]">Fine Dining</span>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Bed className="h-5 w-5 text-[#bfa76a]" />
                <span className="text-sm font-semibold text-[#0A1D56]">Premium Rooms</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.3 }}
      >
        <div className="w-8 h-12 border-2 border-[#e2c275]/60 rounded-full flex flex-col items-center justify-center bg-white/10 backdrop-blur-md">
          <ChevronDown className="w-6 h-6 text-[#bfa76a] animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;