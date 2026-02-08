import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ArrowLeft, CheckCircle } from 'lucide-react';
import { PHONE_NUMBER, DemoFormData, GradeLevel, BoardType, SubjectType } from '../types';

const BookDemo: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<DemoFormData>({
    studentName: '',
    grade: '',
    board: '',
    subject: '',
    parentMobile: '',
    preferredTime: '',
    message: ''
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
I want to book a FREE demo class.

Student Name: ${formData.studentName}
Class: ${formData.grade}
Board: ${formData.board}
Subject: ${formData.subject}
Parent Mobile: ${formData.parentMobile}
Preferred Time: ${formData.preferredTime}
Message: ${formData.message}`;

    const url = `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
    
    // Simulate a small delay for better UX (like a "processing" state)
    setTimeout(() => {
        window.open(url, '_blank');
        setIsSubmitting(false);
        // Optional: Navigate to a thank you page or home
        navigate('/');
    }, 800);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border-t-4 border-accent-600">
        <div className="px-8 py-6 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">Book Free Demo</h2>
            <button onClick={() => navigate(-1)} className="text-gray-500 hover:text-gray-700">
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
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent outline-none transition-all"
              placeholder="Enter student's full name"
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none bg-white"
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
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none bg-white"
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
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject Interested</label>
            <select
              name="subject"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none bg-white"
              value={formData.subject}
              onChange={handleChange}
            >
              <option value="">Select Subject</option>
              <option value="Math">Mathematics</option>
              <option value="Science">Science</option>
              <option value="Both">Both</option>
            </select>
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
                className="w-full pl-12 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none"
                placeholder="9876543210"
                value={formData.parentMobile}
                onChange={handleChange}
                />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Time for Demo</label>
            <input
              type="text"
              name="preferredTime"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none"
              placeholder="e.g., 5:00 PM or Weekend Morning"
              value={formData.preferredTime}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
            <textarea
              name="message"
              rows={2}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent-500 outline-none resize-none"
              placeholder="Any specific topics or doubts?"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center bg-accent-600 hover:bg-accent-700 text-white font-bold py-3 px-4 rounded-xl shadow-lg transform transition-all active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed mt-4"
          >
            {isSubmitting ? 'Opening WhatsApp...' : (
                <>
                    Book Demo via WhatsApp <Send size={18} className="ml-2" />
                </>
            )}
          </button>
          
          <p className="text-center text-xs text-gray-500 mt-4">
            By clicking above, your details will be pre-filled in WhatsApp.
          </p>
        </form>
      </div>
    </div>
  );
};

export default BookDemo;