import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowRight, Star } from 'lucide-react';
import { FACULTY_NAME, FACULTY_EXP } from '../types';
import AboutSection from '../components/AboutSection';
import ClassesSection from '../components/ClassesSection';
import FeaturesSection from '../components/FeaturesSection';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative bg-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="/hero-bg.png" 
            alt="Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-900/90 to-transparent z-0"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 flex flex-col md:flex-row items-center">
          <div className="md:w-3/5 space-y-6">
            <div className="inline-flex items-center bg-accent-600 px-3 py-1 rounded-full text-sm font-semibold mb-2">
                <Star size={14} className="mr-1 fill-white" /> Trusted by 10+ Parents
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Expert Math & Science <br/>
              <span className="text-blue-300">Coaching for Class 6–10</span>
            </h1>
            <p className="text-xl text-gray-200 max-w-lg">
              Unlock your child's potential with personalized attention, strong concept building, and result-oriented methodologies.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => navigate('/book-demo')}
                className="bg-accent-600 hover:bg-accent-700 text-white text-lg font-bold px-8 py-4 rounded-lg shadow-lg transform transition hover:scale-105 flex items-center justify-center"
              >
                Book Free Demo Class <ArrowRight className="ml-2" />
              </button>
              <button 
                onClick={() => navigate('/enroll')}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white text-lg font-bold px-8 py-4 rounded-lg transition flex items-center justify-center"
              >
                Enroll Now
              </button>
            </div>
            
            <div className="pt-8 flex space-x-6 text-sm font-medium text-gray-300">
               <span className="flex items-center"><CheckCircle size={16} className="text-green-400 mr-2" /> {FACULTY_EXP} Experience</span>
               <span className="flex items-center"><CheckCircle size={16} className="text-green-400 mr-2" /> CBSE / ICSE / HSEC</span>
            </div>
          </div>
          
          <div className="md:w-2/5 mt-10 md:mt-0 flex justify-center">
            <div className="relative">
                <div className="absolute -inset-4 bg-accent-500 rounded-full opacity-30 blur-xl animate-pulse"></div>
                <img 
                  src="/home-hero.jpg" 
                  alt="Faculty" 
                  className="relative w-80 h-80 md:w-96 md:h-96 object-cover rounded-full border-4 border-white shadow-2xl"
                />
                 <div className="absolute bottom-4 right-4 bg-white text-primary-900 px-4 py-2 rounded-lg shadow-lg text-center">
                    <p className="font-bold text-lg">{FACULTY_NAME}</p>
                    <p className="text-xs font-semibold text-gray-500">Ex-School Teacher</p>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Faculty */}
      <AboutSection />

      {/* Classes Offered */}
      <ClassesSection />

      {/* Features */}
      <FeaturesSection />

      {/* CTA Section */}
      <section className="bg-primary-800 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Ready to improve your grades?</h2>
            <p className="text-blue-100 mb-8 text-lg">Join V-Classes today and experience the difference in learning.</p>
            <div className="flex justify-center gap-4">
                <button 
                    onClick={() => navigate('/book-demo')}
                    className="bg-accent-600 hover:bg-accent-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition"
                >
                    Get Free Demo
                </button>
            </div>
        </div>
      </section>

    </div>
  );
};

export default Home;