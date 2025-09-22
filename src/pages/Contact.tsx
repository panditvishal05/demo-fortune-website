import React from "react";

const Contact: React.FC = () => {
  return (
    <section className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Contact Details</h3>
        <p>Phone: <a href="tel:+918894567890" className="text-accent">+91 8894567890</a></p>
        <p>Email: <a href="mailto:info@fortuneparkpalampur.com" className="text-accent">info@fortuneparkpalampur.com</a></p>
        <p>Address: Palampur, Himachal Pradesh, India</p>
      </div>
      <div className="mb-8">
        <h3 className="text-xl font-semibold mb-2">Location</h3>
        <iframe
          title="Hotel Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.123456789!2d76.543210!3d32.110987!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391b4b123456789:0xabcdef123456789!2sFortune%20Park%20Palampur!5e0!3m2!1sen!2sin!4v1690000000000!5m2!1sen!2sin"
          width="100%"
          height="250"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">Quick Enquiry Form</h3>
        <form className="grid gap-4 max-w-md">
          <input type="text" placeholder="Name" className="border p-2 rounded" required />
          <input type="email" placeholder="Email" className="border p-2 rounded" required />
          <input type="tel" placeholder="Phone" className="border p-2 rounded" required />
          <textarea placeholder="Message" className="border p-2 rounded" rows={3} required />
          <button type="submit" className="bg-accent text-accent-foreground px-4 py-2 rounded hover:bg-accent/90">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
