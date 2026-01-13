import React from 'react';
import ContactHero from './ContactHero';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const ContactPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <ContactHero />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold mb-6 text-brand-black">Get in Touch</h3>
              <p className="text-gray-500 leading-relaxed mb-8">
                We'd love to hear from you. Whether you have a question about our menu, need assistance with an order, or just want to say hi.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-50 rounded-full text-[#be123c]">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-black">Visit Us</h4>
                  <p className="text-gray-500 text-sm">123 Bakery Street, Fashion District<br />New York, NY 10012</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-50 rounded-full text-[#be123c]">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-black">Email Us</h4>
                  <p className="text-gray-500 text-sm">hello@moonstone.brand</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-50 rounded-full text-[#be123c]">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-black">Call Us</h4>
                  <p className="text-gray-500 text-sm">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-gray-50 rounded-full text-[#be123c]">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-brand-black">Opening Hours</h4>
                  <p className="text-gray-500 text-sm">Mon - Fri: 7am - 8pm<br />Sat - Sun: 8am - 9pm</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Placeholder */}
          <div className="lg:col-span-2 bg-[#faf9f6] rounded-[2rem] p-8 md:p-12">
            <h3 className="font-serif text-2xl font-bold mb-8 text-brand-black">Send a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] transition-colors bg-white" placeholder="Jane" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] transition-colors bg-white" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] transition-colors bg-white" placeholder="jane@example.com" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#be123c] focus:ring-1 focus:ring-[#be123c] transition-colors bg-white resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <button type="button" className="bg-[#be123c] hover:bg-[#9f1239] text-white px-8 py-4 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-red-900/20 w-full md:w-auto">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Map */}
          <div className="lg:col-span-3 w-full h-[400px] rounded-[2rem] overflow-hidden shadow-sm">
            <iframe
              src="https://maps.google.com/maps?q=Moonstone+Concept+Store&ll=46.0732306,17.2265625&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Moonstone Concept Store Map"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;