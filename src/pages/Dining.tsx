import React from "react";
import diningImg from "@/assets/dining.jpg";

const Dining: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto py-16 px-6 space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-gray-800">Dining & Café</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Experience culinary delights at Fortune Park Palampur. From Himachali specialties to international flavors, our restaurants and cafés offer something for every taste.
        </p>
      </div>

      {/* Dining Showcase */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
          <img
            src={diningImg}
            alt="Fortune Deli & All-Day Dining"
            className="w-full h-64 object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
            <h3 className="text-white text-xl font-semibold">Fortune Deli & All-Day Dining</h3>
          </div>
        </div>

        <div className="relative rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
          <img
            src={diningImg}
            alt="Signature Dish"
            className="w-full h-64 object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
            <h3 className="text-white text-xl font-semibold">Signature Dishes</h3>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="text-center md:text-left space-y-4">
        <p className="text-gray-700 text-lg">
          Enjoy a variety of cuisines at our signature restaurants, including local Himachali specialties and international favorites. Whether you prefer fine dining or a cozy café experience, we have something for everyone.
        </p>
      </div>

      {/* Special Offers */}
      <div className="bg-yellow-50 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
        <h3 className="text-2xl font-bold mb-4 text-gray-800">Special Offers</h3>
        <ul className="list-disc pl-6 space-y-2 text-gray-700">
          <li>Seasonal Menus</li>
          <li>Himachali Cuisine Specials</li>
          <li>Exclusive Dining Packages</li>
          <li>Weekend Brunch Deals</li>
          <li>Festive Celebrations & Themed Nights</li>
        </ul>
      </div>

      {/* Call to Action */}
      <div className="text-center mt-8">
        <p className="text-lg text-gray-700 mb-4">
          Reserve your table today and indulge in a memorable culinary experience.
        </p>
        <a
          href="#book"
          className="inline-block px-8 py-3 bg-yellow-500 text-white font-semibold rounded-lg shadow hover:bg-yellow-600 transition-colors duration-300"
        >
          Book a Table
        </a>
      </div>
    </section>
  );
};

export default Dining;
