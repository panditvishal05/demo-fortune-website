import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Wifi, Tv, Coffee, Bath, Mountain, Users } from "lucide-react";
import deluxeRoomImage from "@/assets/deluxe-room.jpg";
import BookingDialog from "./BookingDialog";
import { motion } from "framer-motion";

const RoomsSection = () => {
  const rooms = [
    {
      title: "Deluxe Room",
      price: "₹4,500",
      period: "per night",
      image: deluxeRoomImage,
      size: "350 sq ft",
      guests: "2 Guests",
      description: "Elegantly designed room with modern amenities and garden views, perfect for a comfortable stay.",
      amenities: [
        { icon: Mountain, name: "Garden View" },
        { icon: Wifi, name: "Free WiFi" },
        { icon: Tv, name: "Smart TV" },
        { icon: Coffee, name: "Mini Bar" }
      ],
      features: ["King Size Bed", "Work Desk", "Room Service", "Air Conditioning"]
    },
    {
      title: "Valley View Suite",
      price: "₹7,500",
      period: "per night",
      image: deluxeRoomImage,
      size: "500 sq ft",
      guests: "2-3 Guests",
      description: "Spacious suite with breathtaking valley views and separate living area for ultimate comfort.",
      amenities: [
        { icon: Mountain, name: "Valley View" },
        { icon: Wifi, name: "Free WiFi" },
        { icon: Tv, name: "Smart TV" },
        { icon: Bath, name: "Luxury Bath" }
      ],
      features: ["Living Area", "Balcony", "Premium Amenities", "Complimentary Breakfast"],
      popular: true
    },
    {
      title: "Premium Suite",
      price: "₹12,000",
      period: "per night",
      image: deluxeRoomImage,
      size: "750 sq ft",
      guests: "4 Guests",
      description: "Our finest accommodation with panoramic mountain views, luxury furnishings, and premium services.",
      amenities: [
        { icon: Mountain, name: "Mountain View" },
        { icon: Users, name: "Family Suite" },
        { icon: Bath, name: "Jacuzzi" },
        { icon: Coffee, name: "Premium Bar" }
      ],
      features: ["Master Bedroom", "Butler Service", "Private Terrace", "Executive Lounge Access"]
    }
  ];

  return (
    <section id="rooms" className="py-20 bg-gradient-to-br from-[#fffbe6] via-[#f8e7c9]/60 to-[#e2c275]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-extrabold text-[#bfa76a] mb-4 drop-shadow-lg">
            Luxury Rooms & Suites
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#bfa76a] to-[#e2c275] mx-auto mb-6 rounded-full"></div>
          <p className="text-lg text-[#0A1D56]/80 max-w-3xl mx-auto">
            Choose from our thoughtfully designed rooms and suites, each offering stunning views and modern amenities for an unforgettable stay experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
            >
              <Card className="bg-gradient-to-br from-[#fffbe6]/80 via-[#f8e7c9]/60 to-[#e2c275]/20 shadow-lg hover:shadow-2xl transition-all duration-500 border-none overflow-hidden group relative hover:scale-105 hover:-translate-y-2">
                {room.popular && (
                  <Badge className="absolute top-4 right-4 z-10 bg-gradient-to-r from-[#bfa76a] to-[#e2c275] text-white shadow-md">
                    Most Popular
                  </Badge>
                )}
                <div className="relative h-64 overflow-hidden rounded-t-2xl">
                  <img 
                    src={room.image} 
                    alt={room.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1D56]/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center space-x-4 text-sm">
                      <span>{room.size}</span>
                      <span>{room.guests}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-serif font-bold text-[#bfa76a]">
                      {room.title}
                    </h3>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#e2c275]">{room.price}</div>
                      <div className="text-sm text-[#0A1D56]/60">{room.period}</div>
                    </div>
                  </div>
                  <p className="text-[#0A1D56]/80 mb-4 leading-relaxed">
                    {room.description}
                  </p>
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {room.amenities.map((amenity, amenityIndex) => (
                      <div key={amenityIndex} className="flex items-center space-x-2">
                        <amenity.icon className="h-4 w-4 text-[#bfa76a]" />
                        <span className="text-sm text-[#0A1D56]/70">{amenity.name}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 mb-6">
                    {room.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-[#e2c275] rounded-full"></div>
                        <span className="text-sm text-[#0A1D56]/70">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <BookingDialog>
                    <Button 
                      className="w-full bg-gradient-to-r from-[#bfa76a] to-[#e2c275] hover:from-[#e2c275] hover:to-[#bfa76a] text-white font-bold shadow-lg px-5 py-2 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                      size="lg"
                    >
                      Book Now
                    </Button>
                  </BookingDialog>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <p className="text-[#0A1D56]/70 mb-6">
            All rooms include complimentary WiFi, room service, and access to hotel amenities.
          </p>
          <Button variant="outline" size="lg" className="border-[#e2c275] text-[#bfa76a] hover:bg-[#e2c275] hover:text-white font-bold rounded-full px-8 py-3 transition-all duration-300 hover:scale-105 hover:shadow-lg">
            View All Rooms & Packages
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default RoomsSection;