import React from 'react';
import { useNavigate } from 'react-router-dom';
import AboutSection from '../components/AboutSection';
import FeaturesSection from '../components/FeaturesSection';

const About: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="pt-8 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <h1 className="text-4xl font-extrabold text-primary-900">About V-Classes</h1>
        <p className="mt-4 text-xl text-gray-600">Dedicated to academic excellence and building strong foundations.</p>
      </div>
      
      <AboutSection />
      <FeaturesSection />
      
      <section className="bg-blue-50 py-16">
         <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Want to experience our teaching method?</h2>
             <button 
                onClick={() => navigate('/book-demo')}
                className="bg-accent-600 hover:bg-accent-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition"
            >
                Book a Free Demo Class
            </button>
         </div>
      </section>
    </div>
  );
};

export default About;