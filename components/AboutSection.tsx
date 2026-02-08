import React from 'react';
import { Award, Book, Users } from 'lucide-react';
import { FACULTY_NAME } from '../types';

const AboutSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-extrabold text-primary-900 sm:text-4xl">Meet Your Mentor</h2>
                <div className="h-1 w-20 bg-accent-500 mx-auto mt-4 rounded-full"></div>
            </div>
            
            <div className="bg-blue-50 rounded-2xl p-8 md:p-12 shadow-inner flex flex-col md:flex-row items-center gap-10">
                <div className="md:w-1/3">
                    <img src="/home-hero.jpg" alt="Teaching" className="rounded-xl shadow-lg w-full" />
                </div>
                <div className="md:w-2/3 space-y-4">
                    <h3 className="text-2xl font-bold text-gray-900">{FACULTY_NAME}</h3>
                    <p className="text-gray-600 leading-relaxed">
                        With over <span className="font-bold text-primary-700">11 years of experience</span> in shaping young minds, Vinita Ma'am specializes in simplifying complex concepts in Mathematics and Science. She believes in a student-focused learning approach where every child's unique pace is respected.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                            <Award className="text-accent-500 mb-2" />
                            <h4 className="font-bold text-gray-800">B.Sc. Chem (Hons.)</h4>
                            <p className="text-xs text-gray-500">Academic Excellence</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                            <Book className="text-accent-500 mb-2" />
                            <h4 className="font-bold text-gray-800">B.Ed Qualified</h4>
                            <p className="text-xs text-gray-500">Certified Educator</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                            <Users className="text-accent-500 mb-2" />
                            <h4 className="font-bold text-gray-800">CTET Qualified</h4>
                            <p className="text-xs text-gray-500">National Standard</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default AboutSection;