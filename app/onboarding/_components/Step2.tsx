"use client";
import React from 'react';
import { Eye } from 'lucide-react';

const Step2 = ({ formData, setFormData }) => {
  const industries = [
    'Crypto',
    'E-Commerce',
    'Fintech',
    'Health Tech',
    'Software Outsourcing'
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-700">
          Domain Name <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <input 
            type="text" 
            readOnly
            value={`${formData.domain || 'unpixel'}.hrline.com`}
            className="w-full h-12 px-4 bg-gray-50 border border-gray-200 rounded-lg outline-none text-gray-500 text-sm cursor-not-allowed"
          />
          <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
            <Eye size={18} />
          </button>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-[#1D2433]">What is your industry?</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {industries.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFormData({...formData, industry: item})}
              className={`h-14 border rounded-xl flex items-center justify-between px-4 transition-all ${
                formData.industry === item 
                ? 'border-emerald-500 bg-emerald-50/20 ring-1 ring-emerald-500' 
                : 'border-gray-100 hover:border-gray-200 bg-white'
              }`}
            >
              <span className={`text-sm font-medium ${formData.industry === item ? 'text-emerald-700' : 'text-gray-600'}`}>
                {item}
              </span>
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                formData.industry === item ? 'border-emerald-500' : 'border-gray-200'
              }`}>
                {formData.industry === item && (
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-in fade-in zoom-in duration-200"></div>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Step2;