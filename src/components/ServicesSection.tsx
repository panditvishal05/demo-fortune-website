import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bed, Utensils, Heart, Users, ArrowRight } from "lucide-react";
import deluxeRoomImage from "@/assets/deluxe-room.jpg";
import diningImage from "@/assets/dining.jpg";
import spaImage from "@/assets/spa.jpg";

const ServicesSection = () => {
  const services = [
    {
      icon: Bed,
      title: "Rooms & Suites",
      description: "Luxuriously appointed rooms and suites with stunning valley views, modern amenities, and premium comfort.",
      image: deluxeRoomImage,
      features: ["Valley Views", "Premium Amenities", "24/7 Room Service", "Free WiFi"]
    },
    {
      icon: Utensils,
      title: "Dining & Café",
      description: "Fortune Deli offers all-day dining with local Himachali cuisine and international delicacies in an elegant setting.",
      image: diningImage,
      features: ["All-Day Dining", "Local Cuisine", "International Menu", "Mountain Views"]
    },
    {
      icon: Heart,
      title: "Spa & Wellness",
      description: "Rejuvenate your mind and body with our world-class spa services, fitness center, and wellness treatments.",
      image: spaImage,
      features: ["Spa Treatments", "Fitness Center", "Indoor Pool", "Wellness Programs"]
    },
    {
      icon: Users,
      title: "Events & Conferences",
      description: "State-of-the-art conference facilities and elegant banquet halls for business meetings and special celebrations.",
      image: diningImage,
      features: ["Conference Halls", "Wedding Venues", "Corporate Events", "Catering Services"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Our Premium Services
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Experience luxury and comfort with our comprehensive range of premium services 
            designed to make your stay truly memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-white shadow-card hover:shadow-luxury transition-all duration-500 border-none overflow-hidden group hover-lift animate-fade-in-up" style={{ animationDelay: `${index * 200}ms` }}>
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-overlay opacity-60"></div>
                <div className="absolute top-4 left-4">
                  <div className="bg-accent w-12 h-12 rounded-full flex items-center justify-center">
                    <service.icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-serif font-semibold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full group/btn border-accent text-accent hover:bg-accent hover:text-white transition-all duration-300"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;