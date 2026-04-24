"use client";
import React, { useState } from 'react';
import Step1 from './_components/Strp1';
import Step2 from './_components/Step2';
import Step3 from './_components/Step3';
import Step4 from './_components/Step4';
import { MessageCircle } from 'lucide-react';

const OnboardingPage = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    companyName: '',
    domain: '',
    companySize: '1-10',
    industry: 'Crypto',
  });

  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  const stepInfo = {
    1: {
      title: "We need some of your Company Information",
      description: "This data is needed so that we can easily provide solutions according to your company's capacity",
    },
    2: {
      title: "We can now create a workspace for your team.",
      description: "This data is needed so that we can easily provide solutions according to your company's capacity",
    },
    3: { title: "Next step title here", description: "Description for step 3" },
    4: { title: "Final step title here", description: "Description for step 4" },
  };

  return (
    <div className="flex flex-col md:flex-row flex-1 px-6 md:px-12 pb-12 gap-12 items-center">
      <div className="w-full md:w-1/2 space-y-8">
        <div className="space-y-4">
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`w-6 h-6 rounded-sm transition-colors duration-300 ${
                  s <= step ? 'bg-emerald-500' : 'bg-gray-200'
                }`}
              ></div>
            ))}
          </div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Step {step} of 4
          </p>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-[#1D2433] leading-tight">
          {stepInfo[step].title}
        </h1>

        <p className="text-gray-400 text-lg max-w-md">
          {stepInfo[step].description}
        </p>

        <div className="flex items-center gap-4 pt-4">
          <button
            onClick={step === 1 ? undefined : prevStep}
            className="px-10 py-3 border border-gray-300 rounded-lg font-bold text-[#1D2433] hover:bg-gray-50 transition-all"
          >
            {step === 1 ? 'Cancel' : 'Go Back'}
          </button>
          <button
            onClick={nextStep}
            className="px-10 py-3 bg-[#101828] text-white rounded-lg font-bold hover:bg-gray-800 transition-all"
          >
            Continue
          </button>
        </div>
      </div>

      <div className="w-full md:w-1/2 bg-gray-50 rounded-3xl p-4 md:p-8">
        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-10 space-y-8 min-h-[500px] flex flex-col justify-center">
          {step === 1 && <Step1 formData={formData} setFormData={setFormData} />}
          {step === 2 && <Step2 formData={formData} setFormData={setFormData} />}
          {step === 3 && <Step3 formData={formData} setFormData={setFormData} />}
          {step === 4 && <Step4 formData={formData} setFormData={setFormData} />}
        </div>
      </div>

      <button className="fixed bottom-6 right-6 w-12 h-12 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-emerald-600 transition-all z-50">
        <MessageCircle size={24} />
      </button>
    </div>
  );
};

export default OnboardingPage;