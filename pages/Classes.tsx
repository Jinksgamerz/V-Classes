import React from 'react';
import ClassesSection from '../components/ClassesSection';

const Classes: React.FC = () => {
  return (
    <div className="pt-8 min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 text-center">
        <h1 className="text-4xl font-extrabold text-primary-900">Our Programs</h1>
        <p className="mt-4 text-xl text-gray-600">Structured learning paths for every grade.</p>
      </div>
      
      <ClassesSection />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-primary-900 rounded-2xl p-8 md:p-12 text-white">
              <h2 className="text-2xl font-bold mb-4">Methodology</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                      <h3 className="text-xl font-semibold text-accent-400 mb-2">Conceptual Clarity</h3>
                      <p className="text-gray-300">We focus on "why" and "how" rather than rote learning. Strong basics lead to solving complex problems with ease.</p>
                  </div>
                  <div>
                      <h3 className="text-xl font-semibold text-accent-400 mb-2">Exam Preparation</h3>
                      <p className="text-gray-300">Targeted practice for CBSE, ICSE, and State Boards with previous year question papers and mock tests.</p>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Classes;