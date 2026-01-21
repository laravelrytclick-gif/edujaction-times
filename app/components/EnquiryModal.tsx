"use client";

import React, { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';
import { useModal } from '../context/ModalContext';

const EnquiryModal = () => {
  const { isOpen, closeModal } = useModal();
  const [activeTab, setActiveTab] = useState<'study' | 'mbbs'>('study');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    destination: '',
    courseName: '',
    intake: '',
    passingYear: '',
    neetScore: '',
  });

  // Theme Colors based on your screenshots
  const colors = {
    primaryGreen: '#000080', // The green from Study/MBBS buttonsbg-[#e6f2ff]/30
    darkSubmit: '#1a3a34',   // The dark teal/black from the Submit button
    lightGray: '#f3f4f6',    // For inactive tabs
  };

  const tabImages = {
    study: "https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg", 
    mbbs: "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg"   
  };

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitted:', { ...formData, type: activeTab });
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-3xl overflow-hidden flex flex-col md:flex-row max-w-4xl w-full shadow-2xl relative border border-gray-100">
        
        {/* Left Side: Branding */}
        <div className="hidden md:flex md:w-5/12 bg-gray-50 p-10 flex-col items-center text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {activeTab === 'study' ? 'Study Abroad' : 'MBBS Abroad'}
          </h2>
          <p className="text-gray-600 text-sm mb-8">
            {activeTab === 'study' ? "Find your dream university." : "Start your medical journey."}
          </p>
          <div className="w-64 h-80 bg-white rounded-t-full overflow-hidden border-4 border-white shadow-lg">
             <img 
               src={tabImages[activeTab]} 
               alt="Student" 
               className="w-full h-full object-cover transition-all duration-500"
             />
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-7/12 p-8 md:p-10 bg-white">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">Enquire Now</h3>
            <button onClick={closeModal} className="p-1 hover:bg-gray-100 rounded-full">
              <X size={24} className="text-gray-400" />
            </button>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Toggle Buttons - Matching Screenshot Theme */}
            <div className="flex gap-3 mb-6">
              <button 
                type="button" 
                style={{ backgroundColor: activeTab === 'study' ? colors.primaryGreen : colors.lightGray }}
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeTab === 'study' ? 'text-white' : 'text-gray-700'}`}
                onClick={() => setActiveTab('study')}
              >
                Study Abroad
              </button>
              <button 
                type="button" 
                style={{ backgroundColor: activeTab === 'mbbs' ? colors.primaryGreen : colors.lightGray }}
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${activeTab === 'mbbs' ? 'text-white' : 'text-gray-700'}`}
                onClick={() => setActiveTab('mbbs')}
              >
                MBBS Abroad
              </button>
            </div>

            <input type="text" name="name" placeholder="Your Name" onChange={handleInputChange} className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-green-500" />
            
            <div className="flex gap-2">
              <div className="border border-gray-200 p-3 rounded-xl bg-gray-50 text-gray-500 font-medium">+91</div>
              <input type="tel" name="phone" placeholder="98xxxxxxxx" onChange={handleInputChange} className="flex-1 border border-gray-200 p-3 rounded-xl outline-none focus:border-green-500" />
            </div>

            {/* Destination Selection */}
            <div className="relative">
              <select name="destination" onChange={handleInputChange} className="w-full border border-gray-200 p-3 rounded-xl appearance-none bg-white outline-none focus:border-green-500 text-gray-700">
                <option value="">Select Destination</option>
                <option value="usa">USA</option>
                <option value="uk">UK</option>
                <option value="russia">Russia</option>
                <option value="kazakhstan">Kazakhstan</option>
              </select>
              <ChevronDown className="absolute right-3 top-4 text-gray-400" size={18} />
            </div>

            {/* DYNAMIC FIELDS PER SCREENSHOTS */}
            {activeTab === 'study' ? (
              <>
                <input 
                  type="text" 
                  name="courseName" 
                  placeholder="Enter Course Name" 
                  className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-green-500" 
                  onChange={handleInputChange} 
                />
                <div className="relative">
                  <select name="intake" className="w-full border border-gray-200 p-3 rounded-xl appearance-none bg-white outline-none focus:border-green-500 text-gray-700" onChange={handleInputChange}>
                    <option value="">Select Intake</option>
                    <option value="sept-2026">September 2026</option>
                    <option value="jan-2027">January 2027</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-4 text-gray-400" size={18} />
                </div>
              </>
            ) : (
              <>
                <div className="relative">
                  <select name="passingYear" className="w-full border border-gray-200 p-3 rounded-xl appearance-none bg-white outline-none focus:border-green-500 text-gray-700" onChange={handleInputChange}>
                    <option value="">12th Passing Year</option>
                    <option value="2023">2023</option>
                    <option value="2024">2024</option>
                    <option value="2025">2025</option>
                  </select>
                  <ChevronDown className="absolute right-3 top-4 text-gray-400" size={18} />
                </div>
                <input 
                  type="text" 
                  name="neetScore" 
                  placeholder="NEET Score" 
                  className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:border-green-500" 
                  onChange={handleInputChange} 
                />
              </>
            )}

            {/* Dark Theme Submit Button */}
            <button 
              type="submit" 
              style={{ backgroundColor: '#000080' }}
              className="w-full text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all mt-4"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EnquiryModal;