"use client";
import React from 'react';

const Step4 = ({ formData, setFormData }) => {
  const needs = [
    {
      id: 'onboarding',
      title: 'Onboarding new employees',
      desc: 'I want to onboard a lot of new employees in a consistent and systematic way.'
    },
    {
      id: 'time-tracking',
      title: 'Online time tracking',
      desc: 'I want to track and approve time attendance and time off online, from anywhere.'
    },
    {
      id: 'performance',
      title: 'Performance management',
      desc: 'I want to manage and maintain employee performance in a continuous and objective way.'
    },
    {
      id: 'engagement',
      title: 'Employee engagement',
      desc: 'I want to keep my employees happy, engaged, active, and motivated.'
    },
    {
      id: 'recruitment',
      title: 'Recruitment',
      desc: 'I want to hire the best talents to improve business performance and employer branding.'
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="space-y-1">
        <p className="text-[10px] uppercase font-bold text-gray-300 tracking-wider">Your Domain Name</p>
        <p className="text-sm font-bold text-[#1D2433]">{formData.domain || 'unpixel'}.hrline.com</p>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-bold text-[#1D2433]">Choose according to your needs</h2>
        
        <div className="space-y-3">
          {needs.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFormData({...formData, need: item.id})}
              className={`w-full text-left p-4 border rounded-xl flex items-center justify-between transition-all group ${
                formData.need === item.id 
                ? 'border-emerald-500 bg-emerald-50/10 ring-1 ring-emerald-500' 
                : 'border-gray-100 hover:border-gray-200 bg-white'
              }`}
            >
              <div className="space-y-1 pr-4">
                <h3 className={`text-sm font-bold ${formData.need === item.id ? 'text-emerald-700' : 'text-[#1D2433]'}`}>
                  {item.title}
                </h3>
                <p className="text-[11px] text-gray-400 leading-tight">
                  {item.desc}
                </p>
              </div>
              
              <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${
                formData.need === item.id ? 'border-emerald-500' : 'border-gray-200'
              }`}>
                {formData.need === item.id && (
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

export default Step4;