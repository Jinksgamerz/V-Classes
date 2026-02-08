import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const isActive = (path: string) => location.pathname === path ? 'text-accent-600 font-bold' : 'text-gray-700 hover:text-primary-600';

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <Logo className="h-14" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className={isActive('/')}>Home</Link>
            <Link to="/about" className={isActive('/about')}>About Faculty</Link>
            <Link to="/classes" className={isActive('/classes')}>Classes</Link>
            <Link to="/contact" className={isActive('/contact')}>Contact</Link>
            <Link 
              to="/book-demo" 
              className="bg-accent-600 hover:bg-accent-700 text-white px-5 py-2.5 rounded-full font-semibold transition-colors shadow-sm"
            >
              Book Free Demo
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-700 p-2">
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <Link 
              to="/" 
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              About Faculty
            </Link>
            <Link 
              to="/classes" 
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              Classes Offered
            </Link>
             <Link 
              to="/contact" 
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-md"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <div className="pt-4 space-y-3">
              <Link 
                to="/book-demo" 
                className="block w-full text-center bg-accent-600 text-white px-4 py-3 rounded-lg font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Book Free Demo
              </Link>
               <Link 
                to="/enroll" 
                className="block w-full text-center bg-primary-800 text-white px-4 py-3 rounded-lg font-bold"
                onClick={() => setIsMenuOpen(false)}
              >
                Enroll Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;