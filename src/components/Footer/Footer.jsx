import React from "react";
import { FaInstagram, FaFacebookF, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#071133] text-white">
      <div className="max-w-300 mx-auto px-4 pt-20 pb-8">
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          <div className="max-w-90">
            <h2 className="text-5xl font-extrabold">DigiTools</h2>
            <p className="mt-6 text-[18px] leading-9 text-white/75">
              Premium digital tools for creators, professionals, and businesses.
              Work smarter with our suite of powerful tools.
            </p>
          </div>
          <div className="flex flex-wrap gap-12 md:gap-20">
            <div>
              <h3 className="text-xl font-semibold">Product</h3>
              <ul className="mt-6 space-y-4 text-white/75">
                <li>Features</li>
                <li>Pricing</li>
                <li>Templates</li>
                <li>Integrations</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Company</h3>
              <ul className="mt-6 space-y-4 text-white/75">
                <li>About</li>
                <li>Blog</li>
                <li>Careers</li>
                <li>Press</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Resources</h3>
              <ul className="mt-6 space-y-4 text-white/75">
                <li>Documentation</li>
                <li>Help Center</li>
                <li>Community</li>
                <li>Contact</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Social Links</h3>

              <div className="mt-6 flex gap-4">
                <div className="h-10 w-10 rounded-full bg-white text-[#071133] flex items-center justify-center">
                  <FaInstagram />
                </div>
                <div className="h-10 w-10 rounded-full bg-white text-[#071133] flex items-center justify-center">
                  <FaFacebookF />
                </div>
                <div className="h-10 w-10 rounded-full bg-white text-[#071133] flex items-center justify-center">
                  <FaXTwitter />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/15 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-white/55">
            <p>© 2026 Digitools. All rights reserved.</p>
            <div className="flex gap-6">
              <p>Privacy Policy</p>
              <p>Terms of Service</p>
              <p>Cookies</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;