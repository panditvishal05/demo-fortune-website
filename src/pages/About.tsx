import React from "react";
import BookingDialog from "@/components/BookingDialog";
import { Button } from "@/components/ui/button";

const About: React.FC = () => {
  return (
    <section className="max-w-5xl mx-auto py-16 px-6 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-gray-800">About Us</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Fortune Park Palampur, a proud member of the ITC Hotels Group, blends the legacy of Fortune with world-class hospitality. Nestled in the scenic Kangra Valley, we provide luxury, comfort, and warm hospitality amidst nature.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-6 bg-yellow-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-2xl font-semibold mb-2 text-gray-800">Our Mission</h3>
          <p className="text-gray-700">
            To deliver luxury, comfort, and exceptional hospitality in the lap of nature, ensuring every guest experiences an unforgettable stay.
          </p>
        </div>
        <div className="p-6 bg-blue-50 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-2xl font-semibold mb-2 text-gray-800">Our Vision</h3>
          <p className="text-gray-700">
            To be the most preferred destination in Himachal Pradesh for travelers seeking a perfect blend of natural beauty and world-class services.
          </p>
        </div>
      </div>

      {/* Hotel Highlights / Amenities */}
      <div className="space-y-6">
        <h3 className="text-3xl font-bold text-gray-800">Highlights & Amenities</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-4 bg-white rounded-lg shadow hover:shadow-xl transition-shadow duration-300 text-center">
            <h4 className="font-semibold mb-2">Luxury Rooms</h4>
            <p className="text-gray-600 text-sm">Elegant rooms with stunning views of Kangra Valley.</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow hover:shadow-xl transition-shadow duration-300 text-center">
            <h4 className="font-semibold mb-2">Fine Dining</h4>
            <p className="text-gray-600 text-sm">Exquisite cuisines served with impeccable hospitality.</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow hover:shadow-xl transition-shadow duration-300 text-center">
            <h4 className="font-semibold mb-2">Conference & Banquet</h4>
            <p className="text-gray-600 text-sm">State-of-the-art facilities for business and celebrations.</p>
          </div>
        </div>
      </div>

      {/* Location Section */}
      <div className="space-y-4">
        <h3 className="text-3xl font-bold text-gray-800">Our Location</h3>
        <p className="text-gray-600">Fortune Park Palampur is located in the serene Palampur, Himachal Pradesh, surrounded by tea gardens and the majestic Kangra Valley.</p>
        <div className="rounded-lg overflow-hidden shadow-lg mt-4">
          <iframe
            title="Hotel Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.123456789!2d76.543210!3d32.110987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b4b123456789:0xabcdef123456789!2sFortune%20Park%20Palampur!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
            width="100%"
            height="350"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center mt-8">
        <p className="text-lg text-gray-700 mb-4">
          Experience luxury, comfort, and the beauty of nature with us.
        </p>
        <BookingDialog>
          <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3 text-lg">
            Book Now
          </Button>
        </BookingDialog>
      </div>
    </section>
  );
};

export default About;
