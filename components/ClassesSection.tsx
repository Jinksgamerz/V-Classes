import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Calculator } from 'lucide-react';

const ClassesSection: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-extrabold text-primary-900 sm:text-4xl">Classes We Offer</h2>
                <p className="mt-4 text-xl text-gray-500">Comprehensive curriculum coverage for all major boards</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {['6th', '7th', '8th', '9th', '10th'].map((cls, idx) => (
                    <div key={idx} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6 border-t-4 border-primary-600 flex flex-col items-center text-center">
                        <div className="bg-blue-50 p-4 rounded-full mb-4">
                            {idx < 3 ? <Brain className="text-primary-600" size={24} /> : <Calculator className="text-primary-600" size={24} />}
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">Class {cls}</h3>
                        <div className="space-y-1 mb-6">
                            <p className="text-sm font-semibold text-gray-600">Math & Science</p>
                            <p className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-md">CBSE • ICSE • HSEC</p>
                        </div>
                        <button 
                            onClick={() => navigate('/book-demo')}
                            className="w-full mt-auto bg-primary-600 text-white text-sm font-bold py-2 px-4 rounded hover:bg-primary-700 transition"
                        >
                            Book Demo
                        </button>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default ClassesSection;