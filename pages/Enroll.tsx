import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ArrowLeft, GraduationCap } from 'lucide-react';
import { PHONE_NUMBER, EnrollFormData } from '../types';

const Enroll: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<EnrollFormData>({
    studentName: '',
    grade: '',
    board: '',
    subjects: '',
    parentMobile: '',
    address: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const message = `Hello Vinita Ma’am,
I would like to ENROLL my child in V-Classes.

Student Name: ${formData.studentName}
Class: ${formData.grade}
Board: ${formData.board}
Subjects: ${formData.subjects}
Parent Mobile: ${formData.parentMobile}
Address: ${formData.address || 'Not Provided'}`;

    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    
    setTimeout(() => {
        window.open(url, '_blank');
        setIsSubmitting(false);
        navigate('/');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-blue-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border-t-4 border-primary-800">
        <div className="px-8 py-6 bg-primary-900 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-lg">
                    <GraduationCap size={24} />
                </div>
                <h2 className="text-2xl font-bold">Enroll Now</h2>
            </div>
            <button onClick={() => navigate(-1)} className="text-white/80 hover:text-white">
                <ArrowLeft size={24} />
            </button>
        </div>
        
        <form onSubmit={handleSubmit} className="px-8 py-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
            <input
              type="text"
              name="studentName"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 outline-none"
              placeholder="Full name"
              value={formData.studentName}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Class</label>
                <select
                name="grade"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 outline-none bg-white"
                value={formData.grade}
                onChange={handleChange}
                >
                <option value="">Select</option>
                <option value="6th">6th</option>
                <option value="7th">7th</option>
                <option value="8th">8th</option>
                <option value="9th">9th</option>
                <option value="10th">10th</option>
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Board</label>
                <select
                name="board"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 outline-none bg-white"
                value={formData.board}
                onChange={handleChange}
                >
                <option value="">Select</option>
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="HSEC">HSEC</option>
                </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subjects to Enroll</label>
            <input
              type="text"
              name="subjects"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 outline-none"
              placeholder="e.g. Math, Science or Both"
              value={formData.subjects}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Parent Mobile Number</label>
            <div className="relative">
                <span className="absolute left-3 top-2 text-gray-500 font-medium">+91</span>
                <input
                type="tel"
                name="parentMobile"
                required
                pattern="[0-9]{10}"
                className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 outline-none"
                placeholder="9876543210"
                value={formData.parentMobile}
                onChange={handleChange}
                />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address (Optional)</label>
            <textarea
              name="address"
              rows={2}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 outline-none resize-none"
              placeholder="Your area or colony"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center bg-primary-800 hover:bg-primary-900 text-white font-bold py-3 px-4 rounded-xl shadow-lg transform transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
          >
             {isSubmitting ? 'Opening WhatsApp...' : (
                <>
                    Enroll via WhatsApp <Send size={18} className="ml-2" />
                </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Enroll;