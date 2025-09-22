import React from "react";

const Events: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-6">Events & Conferences</h2>
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Business & Banquet Facilities</h3>
        <p className="mb-4">Our hotel offers a modern conference hall and elegant banquet spaces for business meetings, weddings, and special events.</p>
        <ul className="list-disc pl-6 mb-4">
          <li>Conference Hall: Up to 200 seating</li>
          <li>Banquet Hall: Up to 300 seating</li>
        </ul>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">Enquiry Form</h3>
        <form className="grid gap-4 max-w-md">
          <input type="text" placeholder="Name" className="border p-2 rounded" required />
          <input type="email" placeholder="Email" className="border p-2 rounded" required />
          <input type="tel" placeholder="Phone" className="border p-2 rounded" required />
          <textarea placeholder="Event Details" className="border p-2 rounded" rows={3} required />
          <button type="submit" className="bg-accent text-accent-foreground px-4 py-2 rounded hover:bg-accent/90">Submit Enquiry</button>
        </form>
      </div>
    </section>
  );
};

export default Events;
