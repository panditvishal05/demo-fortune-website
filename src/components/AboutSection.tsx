import { Card, CardContent } from "@/components/ui/card";
import { Award, MapPin, Users, Heart } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Award,
      title: "ITC Hotels Group",
      description: "Part of India's leading luxury hotel chain with decades of hospitality excellence"
    },
    {
      icon: MapPin,
      title: "Prime Location",
      description: "Nestled in the beautiful Kangra Valley with stunning views of Dhauladhar mountains"
    },
    {
      icon: Users,
      title: "Professional Service",
      description: "Dedicated staff committed to providing personalized luxury hospitality experience"
    },
    {
      icon: Heart,
      title: "Peaceful Retreat",
      description: "A tranquil escape from city life in the lap of nature's pristine beauty"
    }
  ];

  return (
    <section id="about" className="py-20 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            About Fortune Park Palampur
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Fortune Park Palampur is a luxury 4-star hotel nestled in the scenic Kangra Valley, 
            offering modern amenities, world-class dining, and a peaceful escape amidst the mountains. 
            Our commitment to excellence and warm hospitality makes every stay memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="bg-white shadow-card hover:shadow-luxury transition-all duration-300 border-none hover-lift animate-scale-up" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-6 text-center">
                <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-6">
                Our Mission
              </h3>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                To provide our guests with an extraordinary hospitality experience that combines 
                luxury, comfort, and the natural beauty of Himachal Pradesh. We strive to create 
                lasting memories through our exceptional service and attention to detail.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-foreground">Luxury accommodation with modern amenities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-foreground">World-class dining and wellness facilities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-foreground">Personalized service and warm hospitality</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span className="text-foreground">Sustainable tourism and local community support</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-gold rounded-2xl p-8 text-white">
                <h4 className="text-xl font-serif font-semibold mb-4">
                  Located in Palampur, Himachal Pradesh
                </h4>
                <p className="text-white/90 mb-6">
                  Palampur is a beautiful hill station known for its tea gardens, 
                  pleasant weather, and stunning views of the snow-capped Dhauladhar mountains.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Altitude:</span>
                    <span>1,220 meters</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Distance from Dharamshala:</span>
                    <span>35 km</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nearest Airport:</span>
                    <span>Kangra (40 km)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;