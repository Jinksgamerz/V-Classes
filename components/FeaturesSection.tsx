import React from 'react';
import { Users, Award, CheckCircle, Star } from 'lucide-react';

const FeaturesSection: React.FC = () => {
  return (
    <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-12">
                <h2 className="text-3xl font-extrabold text-primary-900 sm:text-4xl">Why Choose V-Classes?</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { title: "Small Batches", desc: "Limited students per batch ensures individual attention.", icon: <Users /> },
                    { title: "Regular Tests", desc: "Weekly assessments to track progress and improvements.", icon: <Award /> },
                    { title: "Doubt Solving", desc: "Dedicated sessions to clear every single doubt.", icon: <CheckCircle /> },
                    { title: "Board Focus", desc: "Special preparation strategies for board exams.", icon: <Star /> },
                ].map((feature, idx) => (
                    <div key={idx} className="flex flex-col items-center text-center p-6 border border-gray-100 rounded-xl hover:bg-blue-50 transition-colors">
                        <div className="text-accent-600 bg-red-50 p-3 rounded-full mb-4">
                            {feature.icon}
                        </div>
                        <h4 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h4>
                        <p className="text-gray-600 text-sm">{feature.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </section>
  );
};

export default FeaturesSection;