"use client";
import React from 'react';

const Step1 = ({ formData, setFormData }) => {
  const sizes = ['1-10', '11-50', '51-100', '101-200', '201-500', '500+'];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-xl md:text-2xl font-bold text-[#1D2433]">Type the name of your company</h2>
      
      <div className="space-y-5">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">
            Company Name <span className="text-red-500">*</span>
          </label>
          <input 
            type="text" 
            placeholder="e.g. Unpixel"
            value={formData.companyName}
            onChange={(e) => setFormData({...formData, companyName: e.target.value})}
            className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-gray-700">Company Domain name</label>
          <div className="flex flex-col sm:flex-row">
            <input 
              type="text" 
              placeholder="unpixel"
              value={formData.domain}
              onChange={(e) => setFormData({...formData, domain: e.target.value})}
              className="flex-1 h-12 px-4 border border-gray-200 rounded-lg sm:rounded-r-none outline-none focus:border-emerald-500 transition-all text-sm"
            />
            <div className="h-12 px-4 bg-gray-100 border border-t-0 sm:border-t sm:border-l-0 border-gray-200 rounded-lg sm:rounded-l-none flex items-center text-gray-400 text-sm">
              .hrline.com
            </div>
          </div>
        </div>

        <div className="space-y-4 pt-4">
          <h2 className="text-xl font-bold text-[#1D2433]">What is the size of your company</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setFormData({...formData, companySize: size})}
                className={`h-14 border rounded-xl flex items-center justify-between px-3 transition-all ${
                  formData.companySize === size 
                  ? 'border-emerald-500 bg-emerald-50/30 ring-1 ring-emerald-500' 
                  : 'border-gray-100 hover:border-gray-200 bg-white'
                }`}
              >
                <span className={`text-xs md:text-sm font-medium ${formData.companySize === size ? 'text-emerald-700' : 'text-gray-600'}`}>
                  {size}
                </span>
                <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                  formData.companySize === size ? 'border-emerald-500' : 'border-gray-200'
                }`}>
                  {formData.companySize === size && <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step1;