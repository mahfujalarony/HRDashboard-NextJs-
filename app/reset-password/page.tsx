import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Page = () => {


  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#F9FAFB] px-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-40">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,1000 C300,800 400,900 700,600 C900,400 1000,500 1000,0" stroke="#10B981" strokeWidth="0.5" fill="none" />
          <path d="M0,950 C250,750 350,850 650,550 C850,350 950,450 1000,-50" stroke="#10B981" strokeWidth="0.5" fill="none" />
        </svg>
      </div>

      <div className="w-full max-w-[440px] flex flex-col items-center z-10">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 flex items-center justify-center border-2 border-emerald-500 rounded-md">
            <span className="text-emerald-500 font-bold text-xl">H</span>
          </div>
          <span className="text-xl font-bold text-[#1D2433]">HRDashboard</span>
        </div>

        <h2 className="text-3xl font-bold text-[#1D2433] mb-4 text-center">
          Reset your password
        </h2>
        
        <p className="text-gray-500 text-center text-sm mb-10 px-4 leading-relaxed">
          Enter your email address and we'll send you password reset instructions.
        </p>

        <form className="w-full space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Registered Email<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Input your registered email"
              className="w-full h-12 px-4 rounded-lg border border-gray-200 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-[#101828] text-white rounded-lg font-semibold text-sm hover:bg-gray-800 transition-all shadow-sm"
          >
            Reset Password
          </button>

          <Link 
            href="/login"
            className="w-full h-12 border border-gray-200 flex items-center justify-center rounded-lg font-semibold text-sm text-[#1D2433] hover:bg-gray-50 transition-all"
          >
            Back to Login
          </Link>
        </form>
      </div>
    </div>
  )
}

export default Page