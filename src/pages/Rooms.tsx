import React from "react";

import deluxeRoom from "@/assets/deluxe-room.jpg";
import valleyViewSuite from "@/assets/hotel-hero-new.jpg";
import premiumSuite from "@/assets/hotel-hero.jpg";

const rooms = [
  {
    name: "Deluxe Room",
    image: deluxeRoom,
    price: "₹6,000 - ₹8,000/night",
    description: "Elegant room with modern amenities and mountain views."
  },
  {
    name: "Valley View Suite",
    image: valleyViewSuite,
    price: "₹10,000 - ₹12,000/night",
    description: "Spacious suite overlooking the scenic Kangra Valley."
  },
  {
    name: "Premium Suite",
    image: premiumSuite,
    price: "₹14,000 - ₹16,000/night",
    description: "Luxurious suite with premium facilities and comfort."
  }
];

const features = ["Free WiFi", "Smart TV", "Mini Bar", "Room Service"];

const Rooms: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-8">Rooms & Suites</h2>
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {rooms.map((room) => (
          <div key={room.name} className="bg-white rounded-lg shadow p-4 flex flex-col items-center">
            <img src={room.image} alt={room.name} className="w-full h-40 object-cover rounded mb-4" />
            <h3 className="text-xl font-semibold mb-2">{room.name}</h3>
            <p className="text-accent font-bold mb-2">{room.price}</p>
            <p className="mb-4 text-center">{room.description}</p>
            <ul className="mb-4 text-sm text-muted-foreground">
              {features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <button className="bg-accent text-accent-foreground px-4 py-2 rounded hover:bg-accent/90">Book Now</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Rooms;
