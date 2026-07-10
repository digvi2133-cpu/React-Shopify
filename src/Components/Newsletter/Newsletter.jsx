import React from "react";

const Newsletter = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-white to-purple-50">
      <div className="max-w-5xl px-6 mx-auto">
        <div className="p-10 text-center bg-white shadow-2xl rounded-3xl md:p-16">

          <span className="inline-block px-4 py-2 mb-5 text-sm font-semibold tracking-widest text-pink-600 uppercase bg-pink-100 rounded-full">
            Stay Updated
          </span>

          <h2 className="text-4xl font-bold text-gray-900 md:text-5xl">
            Join Our Newsletter
          </h2>

          <p className="max-w-2xl mx-auto mt-6 text-lg text-gray-500">
            Subscribe to receive exclusive offers, fashion updates, and early
            access to our newest collections.
          </p>

          <div className="flex flex-col max-w-2xl gap-4 mx-auto mt-10 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-6 py-4 text-gray-700 border border-gray-300 rounded-full outline-none focus:ring-2 focus:ring-pink-500"
            />

            <button className="px-8 py-4 font-semibold text-white transition-all duration-300 bg-black rounded-full hover:bg-pink-600 hover:scale-105">
              Subscribe
            </button>
          </div>

          <p className="mt-6 text-sm text-gray-400">
            We respect your privacy. No spam, unsubscribe anytime.
          </p>

        </div>
      </div>
    </section>
  );
};

export default Newsletter;