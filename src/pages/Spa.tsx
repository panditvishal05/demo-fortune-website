import React from "react";

const services = [
  "Spa",
  "Sauna",
  "Steam Bath",
  "Indoor Pool",
  "Fitness Center"
];

const packages = [
  "Relaxation Package",
  "Couple Spa",
  "Ayurvedic Treatments"
];

const Spa: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-6">Spa & Wellness</h2>
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Services</h3>
        <ul className="list-disc pl-6 mb-4">
          {services.map((service) => (
            <li key={service}>{service}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">Wellness Packages</h3>
        <ul className="list-disc pl-6">
          {packages.map((pkg) => (
            <li key={pkg}>{pkg}</li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Spa;
