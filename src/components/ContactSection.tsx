import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 8894567890", "+91 1894-242424"],
      action: "Call Now"
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@fortuneparkpalampur.com", "reservations@fortuneparkpalampur.com"],
      action: "Send Email"
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["Fortune Park Palampur", "Kangra Valley, Palampur", "Himachal Pradesh - 176061"],
      action: "Get Directions"
    },
    {
      icon: Clock,
      title: "Reception",
      details: ["24/7 Front Desk", "Check-in: 3:00 PM", "Check-out: 12:00 PM"],
      action: "View Hours"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to experience luxury in the mountains? Get in touch with us for reservations, 
            inquiries, or any assistance you need.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <Card key={index} className="bg-white shadow-card hover:shadow-luxury transition-all duration-300 border-none hover-lift animate-slide-in-right" style={{ animationDelay: `${index * 100}ms` }}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-accent/10 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                        <info.icon className="h-6 w-6 text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-primary mb-2">{info.title}</h3>
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-muted-foreground text-sm mb-1">
                            {detail}
                          </p>
                        ))}
                        <Button 
                          variant="link" 
                          className="p-0 h-auto text-accent hover:text-accent/80 text-sm mt-2"
                        >
                          {info.action}
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <Card className="bg-white shadow-luxury border-none animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              <CardContent className="p-8">
                <h3 className="text-2xl font-serif font-semibold text-primary mb-6">
                  Send us a Message
                </h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input 
                        placeholder="Enter your full name"
                        className="border-border focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input 
                        type="email"
                        placeholder="Enter your email"
                        className="border-border focus:border-accent"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <Input 
                        placeholder="Enter your phone number"
                        className="border-border focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Subject
                      </label>
                      <Input 
                        placeholder="What can we help you with?"
                        className="border-border focus:border-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <Textarea 
                      placeholder="Tell us about your requirements..."
                      rows={5}
                      className="border-border focus:border-accent resize-none"
                    />
                  </div>

                  <Button 
                    type="submit"
                    size="lg"
                    className="w-full bg-accent hover:bg-accent/90 text-white font-semibold"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <Card className="bg-white shadow-luxury border-none overflow-hidden">
          <CardContent className="p-0">
            <div className="relative h-96 bg-muted">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-primary mb-2">
                    Find Us on Map
                  </h4>
                  <p className="text-muted-foreground">
                    Fortune Park Palampur, Kangra Valley, Himachal Pradesh
                  </p>
                  <Button className="mt-4 bg-accent hover:bg-accent/90 text-white">
                    Open in Google Maps
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ContactSection;