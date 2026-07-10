import React from "react";

const LoginSignup = () => {
  return (
    <section className="flex items-center justify-center min-h-screen px-4 py-12 bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <div className="w-full max-w-md p-8 bg-white shadow-2xl rounded-3xl">

        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Create Account
          </h1>

          <p className="mt-3 text-gray-500">
            Sign up to start shopping with us.
          </p>
        </div>

        <form className="space-y-5">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-5 py-4 border border-gray-300 outline-none rounded-xl focus:ring-2 focus:ring-pink-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-5 py-4 border border-gray-300 outline-none rounded-xl focus:ring-2 focus:ring-pink-500"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-5 py-4 border border-gray-300 outline-none rounded-xl focus:ring-2 focus:ring-pink-500"
          />

          <button
            type="submit"
            className="w-full py-4 font-semibold text-white transition duration-300 bg-black rounded-xl hover:bg-pink-600"
          >
            Create Account
          </button>

        </form>

        <p className="mt-6 text-center text-gray-600">
          Already have an account?{" "}
          <span className="font-semibold text-pink-600 cursor-pointer hover:underline">
            Login
          </span>
        </p>

        <div className="flex items-start gap-3 mt-6">
          <input
            type="checkbox"
            className="mt-1 accent-pink-600"
          />

          <p className="text-sm text-gray-500">
            By continuing, I agree to the Terms & Conditions and Privacy Policy.
          </p>
        </div>

      </div>
    </section>
  );
};

export default LoginSignup;