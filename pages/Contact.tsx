import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { DISPLAY_PHONE, PHONE_NUMBER } from '../types';

const Contact: React.FC = () => {
    
  const handleQuery = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const name = formData.get('name');
    const msg = formData.get('message');
    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(`Hi, I am ${name}. Query: ${msg}`)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-extrabold text-primary-900">Get in Touch</h1>
            <p className="mt-4 text-gray-500">We are here to answer any questions you may have about our classes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Info Card */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h3>
                <div className="space-y-6">
                    <div className="flex items-start">
                        <div className="bg-blue-100 p-3 rounded-full mr-4">
                            <Phone className="text-primary-600" />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">Phone & WhatsApp</p>
                            <a href={`tel:${DISPLAY_PHONE}`} className="text-gray-600 hover:text-primary-600 transition">{DISPLAY_PHONE}</a>
                        </div>
                    </div>
                    
                    <div className="flex items-start">
                        <div className="bg-blue-100 p-3 rounded-full mr-4">
                            <Mail className="text-primary-600" />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">Email</p>
                            <a href="mailto:contact@vclasses.com" className="text-gray-600 hover:text-primary-600 transition">contact@vclasses.com</a>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <div className="bg-blue-100 p-3 rounded-full mr-4">
                            <MapPin className="text-primary-600" />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900">Location</p>
                            <p className="text-gray-600">Laxman Vihar, Gurugram, India</p>
                        </div>
                    </div>
                </div>
                
                {/* Map Placeholder */}
                <div className="mt-8 bg-gray-200 h-48 rounded-lg flex items-center justify-center text-gray-500">
                    Map Integration Placeholder
                </div>
            </div>

            {/* Quick Query Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Send a Message</h3>
                <form onSubmit={handleQuery} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                        <input type="text" name="name" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none" placeholder="Enter your name" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Your Query</label>
                        <textarea name="message" required rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 outline-none resize-none" placeholder="How can we help you?"></textarea>
                    </div>
                    <button type="submit" className="w-full bg-primary-600 text-white font-bold py-3 rounded-lg hover:bg-primary-700 transition shadow-md">
                        Send via WhatsApp
                    </button>
                </form>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;