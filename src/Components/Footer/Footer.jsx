import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="pt-16 pb-8 text-white bg-gray-900">
      <div className="px-6 mx-auto max-w-7xl">

        {/* Top */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">

          {/* Logo */}
          <div>
            <h2 className="text-3xl font-bold">
              Shop<span className="text-pink-500">Sphere</span>
            </h2>

            <p className="mt-4 leading-7 text-gray-400">
              Discover premium fashion with unbeatable quality, exclusive
              collections, and the latest trends.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-xl font-semibold">Company</h3>

            <ul className="space-y-3 text-gray-400">
              <li className="transition cursor-pointer hover:text-pink-500">
                About Us
              </li>
              <li className="transition cursor-pointer hover:text-pink-500">
                Careers
              </li>
              <li className="transition cursor-pointer hover:text-pink-500">
                Blog
              </li>
              <li className="transition cursor-pointer hover:text-pink-500">
                Contact
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="mb-5 text-xl font-semibold">Support</h3>

            <ul className="space-y-3 text-gray-400">
              <li className="transition cursor-pointer hover:text-pink-500">
                Help Center
              </li>
              <li className="transition cursor-pointer hover:text-pink-500">
                Shipping
              </li>
              <li className="transition cursor-pointer hover:text-pink-500">
                Returns
              </li>
              <li className="transition cursor-pointer hover:text-pink-500">
                Privacy Policy
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="mb-5 text-xl font-semibold">Follow Us</h3>

            <div className="flex gap-4">
              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition bg-gray-800 rounded-full hover:bg-pink-600"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition bg-gray-800 rounded-full hover:bg-pink-600"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition bg-gray-800 rounded-full hover:bg-pink-600"
              >
                <FaTwitter />
              </a>

              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 transition bg-gray-800 rounded-full hover:bg-pink-600"
              >
                <FaLinkedinIn />
              </a>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 border-t border-gray-700"></div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between text-sm text-gray-400 md:flex-row">
          <p>© 2026 ShopSphere. All Rights Reserved.</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="transition cursor-pointer hover:text-pink-500">
              Terms
            </span>
            <span className="transition cursor-pointer hover:text-pink-500">
              Privacy
            </span>
            <span className="transition cursor-pointer hover:text-pink-500">
              Cookies
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;