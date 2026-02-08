import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { DISPLAY_PHONE } from '../types';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Brand Info */}
          <div>
            <div className="mb-6">
               <Logo className="h-12" variant="light" />
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed">
              Empowering students from Class 6 to 10 with expert guidance in Mathematics and Science. Join us for a brighter academic future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-accent-500 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-accent-500 transition-colors">About Faculty</Link></li>
              <li><Link to="/classes" className="text-gray-400 hover:text-accent-500 transition-colors">Classes</Link></li>
              <li><Link to="/book-demo" className="text-gray-400 hover:text-accent-500 transition-colors">Book Demo</Link></li>
              <li><Link to="/enroll" className="text-gray-400 hover:text-accent-500 transition-colors">Enroll Now</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
             <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Contact Us</h3>
             <ul className="space-y-4">
               <li className="flex items-start">
                 <MapPin className="text-accent-500 mr-3 mt-1 flex-shrink-0" size={20} />
                 <span className="text-gray-400">Laxman Vihar, Gurugram, India</span>
               </li>
               <li className="flex items-center">
                 <Phone className="text-accent-500 mr-3 flex-shrink-0" size={20} />
                 <a href={`tel:${DISPLAY_PHONE}`} className="text-gray-400 hover:text-white">{DISPLAY_PHONE}</a>
               </li>
             </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} V-Classes. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;