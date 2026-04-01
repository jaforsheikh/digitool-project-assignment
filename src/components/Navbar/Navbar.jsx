import React from "react";
import { IoCartOutline } from "react-icons/io5";

const Navbar = ({ cartCount, setActiveTab }) => {
  const navLinks = ["Products", "Features", "Pricing", "Testimonials", "FAQ"];

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="max-w-300 mx-auto navbar px-4">
        <div className="navbar-start">
          <a className="text-3xl font-bold text-primary">DigiTools</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-4">
            {navLinks.map((link) => (
              <li key={link}>
                <a href="#" className="font-medium hover:text-primary">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-end gap-2">
          <button
            onClick={() => setActiveTab("cart")}
            className="btn btn-ghost btn-circle relative"
          >
            <IoCartOutline className="text-xl" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#7c3aed] text-xs text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button className="btn btn-ghost hidden sm:inline-flex">Login</button>
          <button className="btn btn-primary rounded-full px-5">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;