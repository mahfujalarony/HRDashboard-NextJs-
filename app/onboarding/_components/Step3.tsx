"use client";
import React from 'react';

const Step3 = ({ formData, setFormData }) => {
  const roles = [
    'CEO/Owner/Founder',
    'HR Manager',
    'HR Staff',
    'IT/Tech Manager',
    'IT/Tech Staff',
    'Other'
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-1">
        <p className="text-[10px] uppercase font-bold text-gray-300 tracking-wider">Your Domain Name</p>
        <p className="text-sm font-bold text-[#1D2433]">{formData.domain || 'unpixel'}.hrline.com</p>
      </div>

      <div className="space-y-6">
        <h2 className="text-xl font-bold text-[#1D2433]">Choose role</h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {roles.map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setFormData({...formData, role: role})}
              className={`h-14 border rounded-xl flex items-center justify-between px-4 transition-all ${
                formData.role === role 
                ? 'border-emerald-500 bg-emerald-50/20 ring-1 ring-emerald-500' 
                : 'border-gray-100 hover:border-gray-200 bg-white'
              }`}
            >
              <span className={`text-[11px] md:text-xs font-bold ${formData.role === role ? 'text-emerald-700' : 'text-gray-600'}`}>
                {role}
              </span>
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                formData.role === role ? 'border-emerald-500' : 'border-gray-100'
              }`}>
                {formData.role === role && (
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-in fade-in zoom-in duration-200"></div>
                )}
              </div>
            </button>
          ))}
        </div>

        {formData.role === 'Other' && (
          <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
            <label className="text-xs font-bold text-gray-700">
              Input Your Role <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              placeholder="e.g. Lead Designer"
              value={formData.customRole || ''}
              onChange={(e) => setFormData({...formData, customRole: e.target.value})}
              className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Step3;