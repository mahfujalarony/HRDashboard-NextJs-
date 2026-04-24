"use client";
import React, { useState } from 'react';
import { Eye, EyeOff, CheckCircle2, XCircle, Check } from 'lucide-react';
import Link from 'next/link';

const Page = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validations = {
    length: password.length >= 8,
    number: /\d/.test(password),
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
  };

  const allValid = Object.values(validations).every(Boolean) && password === confirmPassword && password !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (allValid) {
      setIsSuccess(true);
    }
  };

  const ValidationItem = ({ isMet, label }) => (
    <div className={`flex items-center gap-2 text-xs ${isMet ? 'text-emerald-500' : 'text-red-400'}`}>
      {isMet ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
      <span>{label}</span>
    </div>
  );

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white px-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,1000 C300,800 400,900 700,600 C900,400 1000,500 1000,0" stroke="#10B981" strokeWidth="1" fill="none" />
          <path d="M0,950 C250,750 350,850 650,550 C850,350 950,450 1000,-50" stroke="#10B981" strokeWidth="1" fill="none" />
        </svg>
      </div>

      <div className="w-full max-w-[460px] flex flex-col items-center z-10">
        {!isSuccess ? (
          <>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 flex items-center justify-center border-2 border-emerald-500 rounded-md bg-white">
                <span className="text-emerald-500 font-bold text-xl">H</span>
              </div>
              <span className="text-xl font-bold text-[#1D2433]">HRDashboard</span>
            </div>

            <h2 className="text-3xl font-bold text-[#1D2433] mb-4 text-center">
              Update your password
            </h2>
            
            <p className="text-gray-500 text-center text-sm mb-10 leading-relaxed max-w-[380px]">
              Set your new password with minimum 8 characters with a combination of letters and numbers
            </p>

            <form onSubmit={handleSubmit} className="w-full space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  New Password<span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••"
                    className="w-full h-12 px-4 pr-12 rounded-lg border border-gray-200 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-3 gap-x-4 pb-2">
                <ValidationItem isMet={validations.length} label="8 characters" />
                <ValidationItem isMet={validations.number} label="Number (0-9)" />
                <ValidationItem isMet={validations.uppercase} label="Uppercase letter (A-Z)" />
                <ValidationItem isMet={validations.lowercase} label="Lowercase letter (a-z)" />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Confirmation New Password<span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-type your new password"
                    className="w-full h-12 px-4 pr-12 rounded-lg border border-gray-200 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-14 bg-[#101828] text-white rounded-xl font-semibold text-base hover:bg-[#1d2939] active:scale-[0.98] transition-all shadow-lg mt-4 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!allValid}
              >
                Submit
              </button>
            </form>
          </>
        ) : (
          <div className="w-full flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
            <div className="relative mb-8">
              <div className="w-24 h-24 bg-emerald-500 rounded-full flex items-center justify-center text-white relative z-10 shadow-lg shadow-emerald-200">
                <Check size={48} strokeWidth={3} />
              </div>
              <div className="absolute -top-4 -left-4 w-4 h-4 bg-blue-400 rounded-full opacity-60"></div>
              <div className="absolute top-0 -right-2 w-3 h-3 bg-yellow-400 rotate-45 opacity-60"></div>
              <div className="absolute bottom-2 -left-6 w-3 h-3 text-emerald-500 opacity-60 font-bold text-xl">~</div>
              <div className="absolute -bottom-2 -right-4 w-4 h-4 bg-emerald-200 rounded-full opacity-60"></div>
              <div className="absolute top-1/2 -right-8 w-3 h-3 text-emerald-400 opacity-80">★</div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-[#1D2433] mb-4 leading-tight">
              Your successfully changed <br /> your password
            </h2>
            
            <p className="text-gray-500 text-sm mb-10 leading-relaxed max-w-[320px]">
              Always remember the password for your account at HRDashboard!
            </p>

            <Link
              href="/signin"
              className="w-full h-14 bg-[#101828] text-white rounded-xl font-semibold text-base flex items-center justify-center hover:bg-[#1d2939] active:scale-[0.98] transition-all shadow-lg"
            >
              Back to Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Page;