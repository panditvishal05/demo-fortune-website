import React from "react";

import hotelHero from "@/assets/hotel-hero.jpg";
import hotelHeroNew from "@/assets/hotel-hero-new.jpg";
import deluxeRoom from "@/assets/deluxe-room.jpg";
import dining from "@/assets/dining.jpg";
import spa from "@/assets/spa.jpg";

const images = [
  hotelHero,
  hotelHeroNew,
  deluxeRoom,
  dining,
  spa
];

const Gallery: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-8">Gallery</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {images.map((img, idx) => (
          <img key={idx} src={img} alt={`Hotel Gallery ${idx + 1}`} className="rounded-lg shadow object-cover w-full h-56" />
        ))}
      </div>
    </section>
  );
};

export default Gallery;
