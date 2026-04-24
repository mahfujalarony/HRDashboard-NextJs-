import React from 'react'

const OnboardingLayout = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-white flex flex-col font-sans">
      <div className="p-6 md:px-12">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 flex items-center justify-center border-2 border-emerald-500 rounded-md">
            <span className="text-emerald-500 font-bold text-xl">H</span>
          </div>
          <span className="text-xl font-bold text-[#1D2433]">HRDashboard</span>
        </div>
      </div>
      <div className="flex-1 flex flex-col">
        {children}
      </div>
    </div>
  )
}

export default OnboardingLayout