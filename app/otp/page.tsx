"use client";
import React, { useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Page = () => {
  const [otp, setOtp] = useState(['', '', '', '']);
  const inputRefs = useRef([]);

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    if (element.nextSibling && element.value !== "") {
      element.nextSibling.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const data = e.clipboardData.getData("text").slice(0, 4).split("");
    if (data.length === 4) {
      setOtp(data);
      inputRefs.current[3].focus();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const otpCode = otp.join("");
    console.log("Submitted OTP:", otpCode);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white px-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,1000 C300,800 400,900 700,600 C900,400 1000,500 1000,0" stroke="#10B981" strokeWidth="1" fill="none" />
          <path d="M0,950 C250,750 350,850 650,550 C850,350 950,450 1000,-50" stroke="#10B981" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="w-full max-w-[460px] flex flex-col items-center z-10">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 flex items-center justify-center border-2 border-emerald-500 rounded-md bg-white">
            <span className="text-emerald-500 font-bold text-xl">H</span>
          </div>
          <span className="text-xl font-bold text-[#1D2433]">HRDashboard</span>
        </div>

        <h2 className="text-3xl font-bold text-[#1D2433] mb-4 text-center">
          OTP Verification
        </h2>
        
        <p className="text-gray-500 text-center text-sm mb-10 leading-relaxed max-w-[340px]">
          We have sent a verification code to email address <br />
          <span className="font-semibold text-[#1D2433]">pristia@gmail.com.</span>{' '}
          <Link href="#" className="text-emerald-500 hover:underline">
            Wrong Email?
          </Link>
        </p>

        <form onSubmit={handleSubmit} className="w-full space-y-10">
          <div className="flex justify-center gap-3 md:gap-4">
            {otp.map((data, index) => (
              <input
                key={index}
                type="text"
                name="otp"
                maxLength="1"
                value={data}
                ref={(el) => (inputRefs.current[index] = el)}
                onChange={(e) => handleChange(e.target, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                className="w-14 h-14 md:w-16 md:h-16 text-center text-2xl font-bold border border-gray-200 rounded-xl outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all bg-white text-[#1D2433]"
                required
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full h-14 bg-[#101828] text-white rounded-xl font-semibold text-base hover:bg-[#1d2939] active:scale-[0.98] transition-all shadow-lg"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Page;