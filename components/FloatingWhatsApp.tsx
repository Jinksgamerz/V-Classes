import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PHONE_NUMBER } from '../types';

const FloatingWhatsApp: React.FC = () => {
  const handleClick = () => {
    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent("Hello! I'm interested in V-Classes.")}`;
    window.open(url, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-transform hover:scale-110 flex items-center justify-center animate-bounce-slow"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={32} fill="white" />
    </button>
  );
};

export default FloatingWhatsApp;