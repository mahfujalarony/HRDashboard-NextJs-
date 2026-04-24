import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Page = () => {

  return (
    <div className="flex flex-col md:flex-row min-h-screen w-full bg-white">
    
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-0">
        <div className="w-full max-w-[420px]">
          <h2 className="mb-8 text-center text-2xl font-bold text-[#1D2433]">
            Login first to your account
          </h2>

          <form className="space-y-5">
            <div>

                <label className='mb-2 block text-sm font-medium text-gray-700'>
                     Full Name<span className="text-red-500">*</span>
                </label>

                <input type="text" 
                placeholder="Input your full name"
                className="h-12 mb-5 w-full rounded-lg border border-emerald-400 px-4 text-sm outline-none"
                />

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address<span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                placeholder="Input your registered email"
                className="h-12 w-full rounded-lg border border-emerald-400 px-4 text-sm outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Password<span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                placeholder="Input your password account"
                className="h-12 w-full rounded-lg border border-gray-200 px-4 text-sm outline-none"
              />
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300" />
                Remember Me
              </label>
            </div>

            <button
              type="submit"
              className="h-12 w-full rounded-lg bg-emerald-500 text-sm font-medium text-white"
            >
              Create Account
            </button>

            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gray-200"></div>
              <span className="text-xs text-gray-500">Or login with</span>
              <div className="h-px flex-1 bg-gray-200"></div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                className="flex h-12 items-center justify-center gap-3 rounded-lg border border-gray-200 text-sm font-medium text-gray-700"
              >
                <Image src="/assets/google.png" alt="Google" width={20} height={20} />
                Google
              </button>

              <button
                type="button"
                className="flex h-12 items-center justify-center gap-3 rounded-lg border border-gray-200 text-sm font-medium text-gray-700"
              >
                <Image src="/assets/apple.png" alt="Apple" width={20} height={20} />
                Apple
              </button>
            </div>

            <p className="text-center text-xs text-gray-400">
              You’re new in here?{' '}
              <Link href="/signin" className="font-medium text-emerald-500">
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>

      <div className="hidden md:flex w-1/2 flex-col">
        <div className="relative h-[65%] w-full">
          <Image
            src="/security.jpg"
            alt="signin"
            fill
            className="object-cover"
          />
        </div>

        <div className="h-[35%] bg-[#101828] text-white px-12 flex flex-col justify-center space-y-4">
          <h3 className="text-sm font-semibold text-emerald-400">
            HRDashboard
          </h3>

          <h1 className="text-4xl font-bold leading-tight">
            Let’s empower your <br /> employees today.
          </h1>

          <p className="text-sm text-gray-300">
            We help to complete all your conveyancing needs easily
          </p>
        </div>
      </div>
    </div>
  )
}

export default Page